function Bomb({ shouldExplode = true }) {
  if (shouldExplode) {
    throw new Error('💥 Boom! Component exploded!');
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#d4edda', borderRadius: '8px' }}>
      <p>✅ Everything is fine! No explosion here.</p>
    </div>
  );
}

export default Bomb;