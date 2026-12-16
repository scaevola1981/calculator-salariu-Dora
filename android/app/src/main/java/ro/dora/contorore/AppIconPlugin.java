package ro.dora.contorore;

import android.content.ComponentName;
import android.content.Context;
import android.content.pm.PackageManager;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AppIcon")
public class AppIconPlugin extends Plugin {

    private static final String ALIAS_RO = "ro.dora.contorore.MainActivityRo";
    private static final String ALIAS_EN = "ro.dora.contorore.MainActivityEn";
    private static final String ALIAS_FIL = "ro.dora.contorore.MainActivityFil";

    @PluginMethod
    public void setIcon(PluginCall call) {
        String icon = call.getString("icon", "ro");
        if (icon == null) {
            icon = "ro";
        }

        String targetAlias;
        switch (icon) {
            case "en":
                targetAlias = ALIAS_EN;
                break;
            case "fil":
                targetAlias = ALIAS_FIL;
                break;
            default:
                targetAlias = ALIAS_RO;
                break;
        }

        try {
            Context context = getContext();
            PackageManager pm = context.getPackageManager();
            String pkg = context.getPackageName();

            String[] allAliases = new String[] { ALIAS_RO, ALIAS_EN, ALIAS_FIL };

            // Enable target alias first so Android always has an active launcher entry
            pm.setComponentEnabledSetting(
                new ComponentName(pkg, targetAlias),
                PackageManager.COMPONENT_ENABLED_STATE_ENABLED,
                PackageManager.DONT_KILL_APP
            );

            // Disable the other aliases
            for (String alias : allAliases) {
                if (!alias.equals(targetAlias)) {
                    pm.setComponentEnabledSetting(
                        new ComponentName(pkg, alias),
                        PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
                        PackageManager.DONT_KILL_APP
                    );
                }
            }

            call.resolve();
        } catch (Exception e) {
            call.reject("Failed to switch app icon: " + e.getMessage());
        }
    }
}
