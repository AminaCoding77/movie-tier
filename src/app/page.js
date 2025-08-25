"use client";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Cardy from "./_components/Cardy";

const Page = () => {
  const [select, setSelect] = useState("S");
  const [movie, setMovie] = useState("");
  const [url, setUrl] = useState("");
  const [divS, setDivS] = useState([]);
  const [divA, setDivA] = useState([]);
  const [divB, setDivB] = useState([]);
  const [divC, setDivC] = useState([]);

  const Delete = (id, tier) => {
    if (tier === "S") {
      const newu = divS.filter((card) => {
        return card.id !== id;
      });
      setDivS(newu);
    } else if (tier === "A") {
      const newu = divA.filter((card) => {
        return card.id !== id;
      });
      setDivA(newu);
    } else if (tier === "B") {
      const newu = divB.filter((card) => {
        return card.id !== id;
      });
      setDivB(newu);
    } else if (tier === "C") {
      const newu = divC.filter((card) => {
        return card.id !== id;
      });
      setDivC(newu);
    }
  };

  const Add = () => {
    if (select === "S") {
      setDivS([
        ...divS,
        { movieName: movie, imgUrl: url, id: Date.now(), tier: select },
      ]);
    } else if (select === "A") {
      setDivA([
        ...divA,
        { movieName: movie, imgUrl: url, id: Date.now(), tier: select },
      ]);
    } else if (select === "B") {
      setDivB([
        ...divB,
        { movieName: movie, imgUrl: url, id: Date.now(), tier: select },
      ]);
    } else if (select === "C") {
      setDivC([
        ...divC,
        { movieName: movie, imgUrl: url, id: Date.now(), tier: select },
      ]);
    }
    setMovie("");
    setUrl("");
    setSelect("S");
    console.log(divS);
  };

  return (
    <div className="w-full h-full flex flex-col items-center mt-20">
      <div className="text-[45px] font-extrabold font-sans">
        🎬 Movie Tier List
      </div>
      <div className="flex gap-3 mt-5">
        <Input
          className="px-10 py-2"
          placeholder="Enter movie name..."
          value={movie}
          onChange={(e) => {
            setMovie(e.target.value);
          }}
        />
        <Input
          className="px-10 py-2"
          placeholder="Enter Img URL"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
          }}
        />
        <select
          value={select}
          onChange={(e) => {
            setSelect(e.target.value);
          }}
          className="border border-gray-200 px-2 py-1 rounded-md"
        >
          <option value="S">S</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
        <Button
          onClick={() => {
            Add();
          }}
        >
          Add
        </Button>
      </div>
      <div className="mt-10 text-[20px] font-bold">TIER S:</div>
      <div className="flex gap-5 mt-5">
        {divS?.map((card) => {
          return (
            <div key={card.id}>
              <Cardy
                movie={card?.movieName}
                url={card?.imgUrl}
                func={() => Delete(card?.id, card?.tier)}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-[20px] font-bold">TIER A:</div>
      <div className="flex gap-5 mt-5">
        {divA?.map((card) => {
          return (
            <div key={card.id}>
              <Cardy
                movie={card?.movieName}
                url={card?.imgUrl}
                func={() => Delete(card?.id, card?.tier)}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-[20px] font-bold">TIER B:</div>
      <div className="flex gap-5 mt-5">
        {divB?.map((card) => {
          return (
            <div key={card.id}>
              <Cardy
                movie={card?.movieName}
                url={card?.imgUrl}
                func={() => Delete(card?.id, card?.tier)}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-[20px] font-bold">TIER C:</div>
      <div className="flex gap-5 mt-5">
        {divC?.map((card) => {
          return (
            <div key={card.id}>
              <Cardy
                movie={card?.movieName}
                url={card?.imgUrl}
                func={() => Delete(card?.id, card?.tier)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
