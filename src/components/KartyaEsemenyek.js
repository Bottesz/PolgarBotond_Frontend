import {useAdatContext} from "../context/AdatContext";
import SorEsemeny from "./SorEsemeny";

export default function KartyaEsemenyek(){
    const {esemenyekLista} = useAdatContext();
    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Esemeny neve</th>
                        <th> Kategoria</th>
                    </tr>
                </thead>
                <tbody>
                    {esemenyekLista.map((r)=> (
                        <SorEsemeny key={esemenyekLista.id} esemeny={e}/>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
