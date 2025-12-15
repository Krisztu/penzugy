import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom";

function FormView({ onSubmit }) {
  const { tipus } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    leiras: '',
    osszeg: '',
    kategoria: '',
    kartyaval: false,
    tipus: tipus
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.leiras || !formData.osszeg || !formData.kategoria) {
      return alert("Nem adtál meg minden kötelező adatot!");
    }
    onSubmit({
      ...formData,
      osszeg: parseFloat(formData.osszeg),
      datum: new Date().toISOString().split('T')[0]
    });
    setFormData({ leiras: '', osszeg: '', kategoria: '', kartyaval: false, tipus: tipus });
    navigate("/dashboard");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const kategoriak = tipus === 'kiadas' 
    ? ['Élelmiszer', 'Szórakozás', 'Közlekedés', 'Egészség', 'Egyéb']
    : ['Fizetés', 'Ajándék', 'Befektetés', 'Egyéb'];

  return (
    <div>
      <h2>{tipus === 'kiadas' ? 'Kiadás' : 'Bevétel'} felvitele</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder='Leírás' 
          name="leiras" 
          value={formData.leiras} 
          onChange={handleChange}
        />
        <input 
          type="number" 
          placeholder='Összeg' 
          name='osszeg' 
          value={formData.osszeg} 
          onChange={handleChange}
        />
        <select name="kategoria" value={formData.kategoria} onChange={handleChange}>
          <option value="">Válassz kategóriát</option>
          {kategoriak.map(kat => (
            <option key={kat} value={kat}>{kat}</option>
          ))}
        </select>
        <label>
          <input 
            type="checkbox" 
            name="kartyaval" 
            checked={formData.kartyaval} 
            onChange={handleChange}
          />
          Kártyával fizetve
        </label>
        <button type='submit'>Hozzáadás</button>
      </form>
    </div>
  )
}

export default FormView