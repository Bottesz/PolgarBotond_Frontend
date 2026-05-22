import {useAdatContext} from "../context/AdatContext";

export default function SorEsemeny({esemeny}) {
    const {setKivalasztott} = useAdatContext();
    return (
        <tr onClick={() =>setKivalasztott(esemeny)}>
            <td>{esemeny.esemeny_nev}</td>
            
        </tr>
    )
}