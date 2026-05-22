import { createContext, useContext, useState, useEffect } from "react";
import api from "./service/api";

const AdatContext = createContext();

export const AdatProvider = ({ children }) => {
  const [kategoriakLista, setKategoriakLista] = useState([]);
  const [esemenyekLista, setEsemenyekLista] = useState([]);
  const [kivalasztott,setKivalasztott] = useState([null]);


  const getKategoriak = async () => {
    const response = await api.get("/api/kategoriak");
    setKategoriakLista(response.data);
  };

  const getEsemenyek = async () => {
    const response = await api.get("/api/esemenyek");
    setEsemenyekLista(response.data);
  };

  const szures = async (kategoria_id) => {
    if(kategoria_id === " ") {
        getEsemenyek();
    } else {
        const response = await api.get(`/api/esemenyek/kategoria${kategoria_id}`)
        setEsemenyekLista(response.data);
    }
  }

  useEffect(() => {
    getKategoriak();
    getEsemenyek();
  }, []);

  return (
    <AdatContext.Provider value={{ kategoriakLista, esemenyekLista, kivalasztott, setKivalasztott,szures }}>
      {children}
    </AdatContext.Provider>
  );
};

export default function useAdatContext(){
    return useContext(AdatContext);
}
