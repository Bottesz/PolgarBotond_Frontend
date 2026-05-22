
import {useAdatContext} from '../context/AdatContext';

export default function Urlap(){
    const {kategoriakLista,szures} = useAdatContext();

    return(
        <div className="urlap-container"> 
        <label id="kat-szuro">Szűrés kategoria szerint:</label>
        <select id="kat-szuro" onChange={(e) => szures(e.target.value)}>
            <option value="">Összes kategoria</option>
            {kategoriakLista.map(k => (
                <option key={k.id} value={k.id}>{k.nev}</option>
            ))}
        </select>
        </div>
    );
}