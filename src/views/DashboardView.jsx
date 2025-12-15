import React from 'react'

function DashboardView({ muveletek }) {
  const aktualisHonap = new Date().getMonth() + 1;
  const aktualisEv = new Date().getFullYear();
  
  const haviMuveletek = muveletek.filter(m => {
    const datum = new Date(m.datum);
    return datum.getMonth() + 1 === aktualisHonap && datum.getFullYear() === aktualisEv;
  });
  
  const bevetelek = haviMuveletek.filter(m => m.tipus === 'bevetel').reduce((sum, m) => sum + m.osszeg, 0);
  const kiadasok = haviMuveletek.filter(m => m.tipus === 'kiadas').reduce((sum, m) => sum + m.osszeg, 0);
  const egyenleg = bevetelek - kiadasok;
  
  return (
    <div>
      <h2>Áttekintés</h2>
      <div>
        <h3>Havi egyenleg: {egyenleg} Ft</h3>
        <p>Bevételek: {bevetelek} Ft</p>
        <p>Kiadások: {kiadasok} Ft</p>
        <p>Tranzakciók száma: {haviMuveletek.length}</p>
      </div>
    </div>
  )
}

export default DashboardView