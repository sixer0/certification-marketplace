import { Container } from '@/components/ui/layout/Container';
import { Button } from '@/components/ui/form/Button';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <Container className="py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4">
          Account Settings
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Manage your account preferences, security settings, and notification options.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
          Profile Settings
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-surface-elevated p-6 rounded-lg">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
            <p className="text-gray-600 mb-2">
              Update your name, email address, and profile picture.
            </p>
            <Button variant="secondary">Edit Profile</Button>
          </div>
          
          <div className="bg-surface-elevated p-6 rounded-lg">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Password & Security</h3>
            <p className="text-gray-600 mb-2">
              Change your password and manage two-factor authentication.
            </p>
            <Button variant="secondary">Security Settings</Button>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
          Notification Preferences
        </h2>
        <div className="bg-surface-elevated p-6 rounded-lg">
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
              Email Notifications
            </p>
            <div className="flex items-center gap-2 mt-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked />
                <span>Program enrollment updates</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked />
                <span>Certification expiration reminders</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Promotional offers and discounts</span>
              </label>
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
              Push Notifications
            </p>
            <div className="flex items-center gap-2 mt-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked />
                <span>New program announcements</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked />
                <span>Live event reminders</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center mt-8">
        <Button variant="primary">Save Changes</Button>
      </div>
    </Container>
  );
}