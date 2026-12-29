import { useState } from 'react';

const documents = [
  'FSD-Node.pdf',
  'React-Notes.pdf',
  'JavaScript-Notes.pdf'
];

function App() {
  const [search, setSearch] = useState('');

  const filteredDocuments = documents.filter(file =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>FSD Notes Portal</h2>

      <input
        type="text"
        placeholder="Search notes"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredDocuments.length === 0 && <p>No notes found</p>}

      {filteredDocuments.map(file => (
        <div className="note" key={file}>
          <span>{file}</span>
          <a href={`http://localhost:5000/files/${encodeURIComponent(file)}`}>
            Download
          </a>
        </div>
      ))}
    </div>
  );
}

export default App;
