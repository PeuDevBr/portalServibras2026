/* eslint-disable simple-import-sort/imports */
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { loadWebDataBase } from "@/services/dataAcess/loadDBData";
import { ImageCard } from "./ImageCard";

const image = [
  "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/Flux_Dev_Create_an_image_of_a_technician_wearing_a_completely__3.jpg?alt=media&token=71473b0d-7fd6-43dc-b052-3864fb4ae348",
  "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/Flux_Dev_Create_an_image_of_a_technician_wearing_a_dark_green__1.jpg?alt=media&token=744f4a35-774b-4bb9-b72c-5f2cc82d0a93",
  "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/Flux_Dev_Create_an_image_of_a_technician_wearing_a_dark_green__1%20(1).jpg?alt=media&token=c210c2ff-9483-409a-a3b0-bac6284ca9c9",
];

const type = [
  "Condicionador de ar",
  "Lavadora e Secadora",
  "Refrigarador e Freezer",
];

const text = [
  "Instalação, manutenção e limpeza de ar-condicionado com qualidade e eficiência. Garantimos o melhor desempenho do seu equipamento e ar mais puro para você .",
  "Instalação, manutenção e limpeza com agilidade e segurança. Serviço rápido e de qualidade com uso de peças originais e técnicos especializados.",
  "Instalação, manutenção e limpeza com qualidade e segurança. Garantimos o bom funcionamento do seu equipamento e a conservação ideal dos alimentos.",
];

const colors = ["", "", ""];

export function Home() {
  useEffect(() => {
    loadWebDataBase();
  }, []);

  return (
    <>
      <Helmet title="Home" />

      <div className="mx-auto grid place-items-center pb-16 pt-32 md:grid-cols-2 lg:grid-cols-3">
        <ImageCard
          image={image[0]}
          type={type[0]}
          text={text[0]}
          colors={colors[0]}
        />
        <ImageCard
          image={image[1]}
          type={type[1]}
          text={text[1]}
          colors={colors[1]}
        />
        <ImageCard
          image={image[2]}
          type={type[2]}
          text={text[2]}
          colors={colors[2]}
        />
      </div>
    </>
  );
}
