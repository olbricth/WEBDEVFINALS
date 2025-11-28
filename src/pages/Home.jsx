export default function Home() {
  return (
    <div className="page">
      <h1>Home</h1>
      <p>Welcome to WebDev2! This is your home dashboard.</p>

      <style>
        {`
          .page { padding: 30px; color: #1e293b; }
          .page p { margin-top: 10px; color: #64748b; }
        `}
      </style>
    </div>
  )
}