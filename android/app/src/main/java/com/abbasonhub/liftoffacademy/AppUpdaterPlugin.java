package com.abbasonhub.liftoffacademy;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import androidx.core.content.pm.PackageInfoCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@CapacitorPlugin(name = "AppUpdater")
public class AppUpdaterPlugin extends Plugin {
    private static final int MAX_REDIRECTS = 5;
    private static final long MAX_APK_BYTES = 160L * 1024L * 1024L;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @PluginMethod
    public void getAppInfo(PluginCall call) {
        try {
            Context context = getContext();
            PackageManager pm = context.getPackageManager();
            PackageInfo info = getInstalledPackageInfo(pm, context.getPackageName());
            long versionCode = PackageInfoCompat.getLongVersionCode(info);
            String versionName = info.versionName != null ? info.versionName : "1.0.0";
            Set<String> certs = extractSigningCertSha256(info);

            JSObject ret = new JSObject();
            ret.put("packageName", context.getPackageName());
            ret.put("versionCode", versionCode);
            ret.put("versionName", versionName);
            ret.put("canRequestPackageInstalls", hasInstallPermission(context));
            ret.put("signingCertSha256", certs.isEmpty() ? "" : certs.iterator().next());
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Unable to read installed app version.", e);
        }
    }

    @PluginMethod
    public void canRequestPackageInstalls(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("granted", hasInstallPermission(getContext()));
        call.resolve(ret);
    }

    @PluginMethod
    public void openInstallPermissionSettings(PluginCall call) {
        try {
            Context context = getContext();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Intent intent = new Intent(
                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + context.getPackageName())
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(intent);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open Android install permission settings.", e);
        }
    }

    @PluginMethod
    public void downloadAndInstallApk(PluginCall call) {
        String downloadUrl = call.getString("url", "");
        String expectedSha256 = call.getString("expectedSha256", "").trim().toLowerCase(Locale.US);

        if (downloadUrl == null || !downloadUrl.startsWith("https://")) {
            call.reject("Update download URL must use HTTPS.");
            return;
        }
        if (!expectedSha256.matches("^[a-f0-9]{64}$")) {
            call.reject("Release integrity checksum (SHA-256) is invalid or missing.");
            return;
        }

        executor.execute(() -> {
            File apkFile = getCachedApkFile(getContext());
            File tempFile = new File(apkFile.getParentFile(), "liftoff-update.apk.part");
            try {
                File parent = apkFile.getParentFile();
                if (parent != null && !parent.exists()) {
                    parent.mkdirs();
                }
                if (tempFile.exists()) {
                    tempFile.delete();
                }

                emitProgress("downloading", 0, 0L, 0L);

                HttpURLConnection conn = openSecureHttpsConnection(downloadUrl);
                long totalBytes = conn.getContentLengthLong();
                long downloadedBytes = 0L;
                int lastReportedPct = -1;

                MessageDigest digest = MessageDigest.getInstance("SHA-256");
                try (
                    InputStream in = new BufferedInputStream(conn.getInputStream());
                    FileOutputStream out = new FileOutputStream(tempFile)
                ) {
                    byte[] buffer = new byte[16384];
                    int read;
                    while ((read = in.read(buffer)) != -1) {
                        downloadedBytes += read;
                        if (downloadedBytes > MAX_APK_BYTES) {
                            throw new SecurityException("Update package exceeds maximum allowed size.");
                        }
                        digest.update(buffer, 0, read);
                        out.write(buffer, 0, read);

                        if (totalBytes > 0) {
                            int pct = (int) Math.min(99L, (downloadedBytes * 100L) / totalBytes);
                            if (pct != lastReportedPct) {
                                lastReportedPct = pct;
                                emitProgress("downloading", pct, downloadedBytes, totalBytes);
                            }
                        }
                    }
                    out.flush();
                } finally {
                    conn.disconnect();
                }

                emitProgress("verifying", 100, downloadedBytes, totalBytes > 0 ? totalBytes : downloadedBytes);

                String actualSha256 = toHex(digest.digest());
                if (!constantTimeEquals(actualSha256, expectedSha256)) {
                    tempFile.delete();
                    call.reject("Security check failed: downloaded APK checksum does not match.");
                    return;
                }

                if (apkFile.exists()) {
                    apkFile.delete();
                }
                if (!tempFile.renameTo(apkFile)) {
                    tempFile.delete();
                    call.reject("Could not store verified APK update.");
                    return;
                }

                verifyApkArchiveMetadata(getContext(), apkFile);

                if (!hasInstallPermission(getContext())) {
                    JSObject res = new JSObject();
                    res.put("status", "permission_required");
                    res.put("verifiedSha256", actualSha256);
                    call.resolve(res);
                    return;
                }

                emitProgress("installing", 100, downloadedBytes, totalBytes > 0 ? totalBytes : downloadedBytes);
                launchApkInstaller(getContext(), apkFile);

                JSObject res = new JSObject();
                res.put("status", "installing");
                res.put("verifiedSha256", actualSha256);
                call.resolve(res);
            } catch (Exception e) {
                if (tempFile.exists()) {
                    tempFile.delete();
                }
                if (e instanceof SecurityException && apkFile.exists()) {
                    apkFile.delete();
                }
                call.reject(e.getMessage() != null ? e.getMessage() : "Unable to download and verify update.", e);
            }
        });
    }

    @PluginMethod
    public void installVerifiedApk(PluginCall call) {
        String expectedSha256 = call.getString("expectedSha256", "").trim().toLowerCase(Locale.US);
        if (!expectedSha256.matches("^[a-f0-9]{64}$")) {
            call.reject("Release integrity checksum is invalid.");
            return;
        }

        executor.execute(() -> {
            File apkFile = getCachedApkFile(getContext());
            if (!apkFile.exists()) {
                call.reject("Cached update package is missing. Please download the update again.");
                return;
            }
            try {
                String actualSha256 = computeFileSha256(apkFile);
                if (!constantTimeEquals(actualSha256, expectedSha256)) {
                    apkFile.delete();
                    call.reject("Cached update failed security checksum verification.");
                    return;
                }
                verifyApkArchiveMetadata(getContext(), apkFile);

                if (!hasInstallPermission(getContext())) {
                    JSObject res = new JSObject();
                    res.put("status", "permission_required");
                    call.resolve(res);
                    return;
                }

                launchApkInstaller(getContext(), apkFile);
                JSObject res = new JSObject();
                res.put("status", "installing");
                call.resolve(res);
            } catch (Exception e) {
                if (apkFile.exists()) {
                    apkFile.delete();
                }
                call.reject(e.getMessage() != null ? e.getMessage() : "Could not launch update installer.", e);
            }
        });
    }

    @PluginMethod
    public void clearCachedApk(PluginCall call) {
        File apkFile = getCachedApkFile(getContext());
        if (apkFile.exists()) {
            apkFile.delete();
        }
        call.resolve();
    }

    private void emitProgress(String stage, int progress, long downloadedBytes, long totalBytes) {
        JSObject payload = new JSObject();
        payload.put("stage", stage);
        payload.put("progress", progress);
        payload.put("downloadedBytes", downloadedBytes);
        payload.put("totalBytes", totalBytes);
        notifyListeners("updateDownloadProgress", payload);
    }

    private static File getCachedApkFile(Context context) {
        return new File(new File(context.getCacheDir(), "updates"), "liftoff-update.apk");
    }

    private static boolean hasInstallPermission(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return true;
        }
        return context.getPackageManager().canRequestPackageInstalls();
    }

    private static HttpURLConnection openSecureHttpsConnection(String initialUrl) throws Exception {
        String currentUrl = initialUrl;
        for (int hop = 0; hop <= MAX_REDIRECTS; hop++) {
            URL url = new URL(currentUrl);
            if (!"https".equalsIgnoreCase(url.getProtocol())) {
                throw new SecurityException("Insecure redirect blocked: updates must use HTTPS.");
            }
            if (url.getUserInfo() != null && !url.getUserInfo().isEmpty()) {
                throw new SecurityException("Blocked update URL containing embedded credentials.");
            }
            String host = url.getHost() != null ? url.getHost().toLowerCase(Locale.US) : "";
            if (host.isEmpty() || "localhost".equals(host) || host.endsWith(".local")) {
                throw new SecurityException("Local update hosts are not allowed.");
            }
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(20000);
            conn.setReadTimeout(30000);
            conn.setRequestProperty("Accept", "application/vnd.android.package-archive,application/octet-stream,*/*");
            int code = conn.getResponseCode();
            if (code >= 300 && code < 400) {
                String location = conn.getHeaderField("Location");
                conn.disconnect();
                if (location == null || location.isEmpty()) {
                    throw new IllegalStateException("Server returned an empty redirect location.");
                }
                URL resolved = new URL(url, location);
                currentUrl = resolved.toString();
                continue;
            }
            if (code < 200 || code >= 300) {
                conn.disconnect();
                throw new IllegalStateException("Update server returned HTTP " + code + ".");
            }
            return conn;
        }
        throw new IllegalStateException("Too many redirects while downloading update.");
    }

    private static PackageInfo getInstalledPackageInfo(PackageManager pm, String packageName)
        throws PackageManager.NameNotFoundException {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            return pm.getPackageInfo(packageName, PackageManager.GET_SIGNING_CERTIFICATES);
        }
        @SuppressWarnings("deprecation")
        PackageInfo legacy = pm.getPackageInfo(packageName, PackageManager.GET_SIGNATURES);
        return legacy;
    }

    private static void verifyApkArchiveMetadata(Context context, File apkFile) throws Exception {
        PackageManager pm = context.getPackageManager();
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
            ? PackageManager.GET_SIGNING_CERTIFICATES
            : PackageManager.GET_SIGNATURES;

        PackageInfo archiveInfo = pm.getPackageArchiveInfo(apkFile.getAbsolutePath(), flags);
        if (archiveInfo == null) {
            throw new SecurityException("Downloaded file is not a valid Android APK package.");
        }
        if (!context.getPackageName().equals(archiveInfo.packageName)) {
            throw new SecurityException("Security check failed: APK package ID does not match LiftOff Academy.");
        }

        PackageInfo installedInfo = getInstalledPackageInfo(pm, context.getPackageName());
        long installedVersion = PackageInfoCompat.getLongVersionCode(installedInfo);
        long archiveVersion = PackageInfoCompat.getLongVersionCode(archiveInfo);
        if (archiveVersion < installedVersion) {
            throw new SecurityException("Security check failed: update version is older than installed app.");
        }

        Set<String> installedCerts = extractSigningCertSha256(installedInfo);
        Set<String> archiveCerts = extractSigningCertSha256(archiveInfo);
        if (!installedCerts.isEmpty()) {
            if (archiveCerts.isEmpty()) {
                throw new SecurityException(
                    "Security check failed: downloaded APK signature could not be verified."
                );
            }
            boolean matches = false;
            for (String cert : archiveCerts) {
                if (installedCerts.contains(cert)) {
                    matches = true;
                    break;
                }
            }
            if (!matches) {
                throw new SecurityException(
                    "Security check failed: APK signing key does not match the installed LiftOff Academy signature."
                );
            }
        }
    }

    private static Set<String> extractSigningCertSha256(PackageInfo info) throws Exception {
        Set<String> fingerprints = new HashSet<>();
        MessageDigest sha256 = MessageDigest.getInstance("SHA-256");

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P && info.signingInfo != null) {
            SigningInfo signingInfo = info.signingInfo;
            Signature[] sigs = signingInfo.hasMultipleSigners()
                ? signingInfo.getApkContentsSigners()
                : signingInfo.getSigningCertificateHistory();
            if (sigs != null) {
                for (Signature sig : sigs) {
                    if (sig != null) {
                        fingerprints.add(toHex(sha256.digest(sig.toByteArray())));
                        sha256.reset();
                    }
                }
            }
            return fingerprints;
        }

        @SuppressWarnings("deprecation")
        Signature[] legacySigs = info.signatures;
        if (legacySigs != null) {
            for (Signature sig : legacySigs) {
                if (sig != null) {
                    fingerprints.add(toHex(sha256.digest(sig.toByteArray())));
                    sha256.reset();
                }
            }
        }
        return fingerprints;
    }

    private static String computeFileSha256(File file) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new BufferedInputStream(new FileInputStream(file))) {
            byte[] buf = new byte[16384];
            int read;
            while ((read = in.read(buf)) != -1) {
                digest.update(buf, 0, read);
            }
        }
        return toHex(digest.digest());
    }

    private static void launchApkInstaller(Context context, File apkFile) {
        Uri uri = FileProvider.getUriForFile(
            context,
            context.getPackageName() + ".fileprovider",
            apkFile
        );
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }

    private static String toHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(String.format(Locale.US, "%02x", b));
        }
        return sb.toString();
    }

    private static boolean constantTimeEquals(String a, String b) {
        if (a == null || b == null || a.length() != b.length()) {
            return false;
        }
        int diff = 0;
        for (int i = 0; i < a.length(); i++) {
            diff |= a.charAt(i) ^ b.charAt(i);
        }
        return diff == 0;
    }
}
