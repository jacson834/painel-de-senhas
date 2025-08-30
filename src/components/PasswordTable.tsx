interface PasswordEntry {
  id: string;
  password: string;
  location: string;
  timestamp: Date;
}

interface PasswordTableProps {
  recentPasswords: PasswordEntry[];
}

export function PasswordTable({ recentPasswords }: PasswordTableProps) {
  const getRowColor = (index: number) => {
    switch (index) {
      case 0: return 'bg-queue-green-dark text-white';
      case 1: return 'bg-queue-green-medium text-white';
      case 2: return 'bg-queue-green-light text-queue-table-text';
      case 3: return 'bg-queue-green-light/70 text-queue-table-text';
      default: return 'bg-queue-green-light/50 text-queue-table-text';
    }
  };

  return (
    <div className="bg-queue-table-bg rounded-lg shadow-card-custom">
      <div className="p-6">
        <h3 className="text-lg font-bold mb-4 text-queue-table-text bg-queue-table-bg p-2 rounded text-center">
          ÚLTIMAS CHAMADAS
        </h3>
        <div className="space-y-2">
          {/* Header */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-queue-table-bg text-queue-table-text p-3 rounded font-bold text-center border border-queue-table-text/20">
              SENHA
            </div>
            <div className="bg-queue-table-bg text-queue-table-text p-3 rounded font-bold text-center border border-queue-table-text/20">
              LOCAL
            </div>
          </div>
          
          {/* Rows */}
          {recentPasswords.map((entry, index) => (
            <div key={entry.id} className="grid grid-cols-2 gap-2">
              <div className={`p-3 rounded text-center font-bold text-lg ${getRowColor(index)}`}>
                {entry.password}
              </div>
              <div className={`p-3 rounded text-center font-bold text-lg ${getRowColor(index)}`}>
                {entry.location}
              </div>
            </div>
          ))}
        </div>
        
        {recentPasswords.length === 0 && (
          <div className="text-center py-8 text-queue-table-text">
            Nenhuma senha chamada ainda
          </div>
        )}
      </div>
    </div>
  );
}