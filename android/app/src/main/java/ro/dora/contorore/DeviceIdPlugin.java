package ro.dora.contorore;

import android.annotation.SuppressLint;
import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "DeviceId")
public class DeviceIdPlugin extends Plugin {

    @SuppressLint("HardwareIds")
    @PluginMethod
    public void getDeviceId(PluginCall call) {
        try {
            String androidId = Settings.Secure.getString(
                getContext().getContentResolver(),
                Settings.Secure.ANDROID_ID
            );
            if (androidId == null || androidId.trim().isEmpty()) {
                call.reject("Could not read Android device ID");
                return;
            }
            JSObject ret = new JSObject();
            ret.put("deviceId", "and_" + androidId.trim().toLowerCase());
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("DeviceId error: " + e.getMessage());
        }
    }
}
