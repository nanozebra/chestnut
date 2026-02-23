import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export function DocumentsPage() {
  const [documents, setDocuments] = useState<Array<{ id: string; title: string; type: string }>>([]);

  useEffect(() => {
    api.documents().then((data) => setDocuments(data.documents)).catch(() => setDocuments([]));
  }, []);

  return (
    <div>
      <h1>Documents</h1>
      <div className="grid">
        {documents.map((doc) => (
          <div key={doc.id} className="card">
            <strong>{doc.title}</strong>
            <div>Type: {doc.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
