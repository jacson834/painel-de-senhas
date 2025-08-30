interface PasswordDisplayProps {
  currentPassword: string;
  location: string;
  welcomeMessage: string;
}

export function PasswordDisplay({ currentPassword, location, welcomeMessage }: PasswordDisplayProps) {
  return (
    <div className="space-y-4">
      {/* Current Password */}
      <div className="bg-gradient-queue text-queue-text p-8 rounded-lg shadow-display border border-queue-bg/20">
        <div className="text-center">
          <div className="text-6xl lg:text-8xl font-bold font-mono tracking-wider password-transition">
            {currentPassword} - <span className="text-orange-400">{location}</span>
          </div>
        </div>
      </div>
      
      {/* Welcome Message */}
      <div className="bg-queue-welcome-bg text-queue-table-text p-6 rounded-lg shadow-card-custom">
        <div className="text-center">
          <p className="text-xl lg:text-2xl font-bold">
            {welcomeMessage}
          </p>
        </div>
      </div>
    </div>
  );
}