import { useState } from "react";
import { Save, Bell, Shield, Palette, Globe } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";

export function Settings() {
  const [settings, setSettings] = useState({
    notifications: {
      emailNotifications: true,
      pushNotifications: false,
      weeklyDigest: true,
    },
    appearance: {
      theme: 'dark',
      compactMode: false,
    },
    general: {
      language: 'en',
      timezone: 'UTC-5',
    },
  });

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Settings</h1>
        <p className="text-[#94a3b8]">Manage your application preferences</p>
      </div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-[#4f46e5] to-[#06b6d4] rounded-lg">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#E6EEF8]">Notifications</h3>
            <p className="text-sm text-[#94a3b8]">Configure how you receive updates</p>
          </div>
        </div>

        <div className="space-y-4">
          <SettingToggle
            label="Email Notifications"
            description="Receive email updates about events and registrations"
            checked={settings.notifications.emailNotifications}
            onChange={(checked) =>
              setSettings({
                ...settings,
                notifications: { ...settings.notifications, emailNotifications: checked },
              })
            }
          />
          <SettingToggle
            label="Push Notifications"
            description="Get real-time notifications in your browser"
            checked={settings.notifications.pushNotifications}
            onChange={(checked) =>
              setSettings({
                ...settings,
                notifications: { ...settings.notifications, pushNotifications: checked },
              })
            }
          />
          <SettingToggle
            label="Weekly Digest"
            description="Receive a weekly summary of events and activities"
            checked={settings.notifications.weeklyDigest}
            onChange={(checked) =>
              setSettings({
                ...settings,
                notifications: { ...settings.notifications, weeklyDigest: checked },
              })
            }
          />
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-[#8b5cf6] to-[#4f46e5] rounded-lg">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#E6EEF8]">Appearance</h3>
            <p className="text-sm text-[#94a3b8]">Customize the look and feel</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Theme
            </label>
            <select
              value={settings.appearance.theme}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  appearance: { ...settings.appearance, theme: e.target.value },
                })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <SettingToggle
            label="Compact Mode"
            description="Use a more condensed layout for better space efficiency"
            checked={settings.appearance.compactMode}
            onChange={(checked) =>
              setSettings({
                ...settings,
                appearance: { ...settings.appearance, compactMode: checked },
              })
            }
          />
        </div>
      </motion.div>

      {/* General */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-[#10b981] to-[#06b6d4] rounded-lg">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#E6EEF8]">General</h3>
            <p className="text-sm text-[#94a3b8]">Basic application settings</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Language
            </label>
            <select
              value={settings.general.language}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  general: { ...settings.general, language: e.target.value },
                })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Timezone
            </label>
            <select
              value={settings.general.timezone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  general: { ...settings.general, timezone: e.target.value },
                })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            >
              <option value="UTC-8">Pacific Time (UTC-8)</option>
              <option value="UTC-5">Eastern Time (UTC-5)</option>
              <option value="UTC+0">UTC</option>
              <option value="UTC+1">Central European Time (UTC+1)</option>
              <option value="UTC+8">China Standard Time (UTC+8)</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-[#ef4444] to-[#f59e0b] rounded-lg">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#E6EEF8]">Security</h3>
            <p className="text-sm text-[#94a3b8]">Manage your account security</p>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full px-4 py-3 bg-slate-800/30 hover:bg-slate-800/50 text-[#E6EEF8] rounded-lg text-left transition-colors">
            Change Password
          </button>
          <button className="w-full px-4 py-3 bg-slate-800/30 hover:bg-slate-800/50 text-[#E6EEF8] rounded-lg text-left transition-colors">
            Two-Factor Authentication
          </button>
          <button className="w-full px-4 py-3 bg-slate-800/30 hover:bg-slate-800/50 text-[#E6EEF8] rounded-lg text-left transition-colors">
            Active Sessions
          </button>
        </div>
      </motion.div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all"
        >
          <Save className="w-5 h-5" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  );
}

interface SettingToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function SettingToggle({ label, description, checked, onChange }: SettingToggleProps) {
  return (
    <div className="flex items-start justify-between py-3">
      <div className="flex-1">
        <div className="text-[#E6EEF8] font-medium mb-1">{label}</div>
        <div className="text-sm text-[#94a3b8]">{description}</div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? 'bg-gradient-to-r from-[#4f46e5] to-[#06b6d4]' : 'bg-slate-700'
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
