import {useAdatContext} from "..context/AdatContext";

export default function EgyEsemeny(){
    const {kivalasztott} = useAdatContext();

    if (!kivalasztott) return <p> Válassz ki egy eseményt </p>;

    return(
        <div className="esemeny-card">
            <img src={kivalasztott.kepURL} alt={kivalasztott.nev} style={{maxWidth: '200px'}}/>
            <h2>{kivalasztott.esemeny_nev}</h2>
            <p>{kivalasztott.leiras}</p>
            <h4>{kivalasztott.datum}</h4>
            <h5>{kivalasztott.ar}</h5>
            <h5>{kivalasztott.resztvevok}</h5>
            <button>Én is Részt veszek</button>
        </div>
    )
}