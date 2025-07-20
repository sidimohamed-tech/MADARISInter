import type { Request, RequestHandler, Response } from "express";
import { parsed } from "yargs";
// const parseData = (data: string): string[] => {
//   const lines = list.split("\r\n").slice(1);

//   const parsedProducts = lines.map((line) => {
//     const parts = line.split("\t");
//     return {
//       code: parts[0],
//       designation: parts[1],
//       casier: parts[2],
//       stock0: parts[3],
//       stock1: parts[4],
//       appro: parts[5],
//       imagesUrl: parts[6],
//     };
//   });
// };
const fetchData = async (req: Request, res: Response) => {
  try {
    const response = await fetch("http://192.168.100.3:8090/4DCGI/APPRO");
    const data = await response.text();
    console.log("Fetched data:", data);
    if (data) {
      const lines = data.split("\r\n").slice(1);
      console.log("Lines:", lines);
      const parsedProducts = lines.map((line) =>
        (([code, designation, casier, stock0, stock1, appro, imagesUrl]) => ({
          code,
          designation,
          casier,
          stock0,
          stock1,
          appro,
          imagesUrl,
        }))(line.split("\t")),
      );
      console.log("Parsed Products:", parsedProducts);

      res.json(parsedProducts);
    } else {
      res.status(404).send("Data not found");
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
export default { fetchData };
