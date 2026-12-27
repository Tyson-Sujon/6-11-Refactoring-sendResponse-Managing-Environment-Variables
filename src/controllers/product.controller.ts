// product.controller file er moddhe sob somoy product er CRUD(e.g:create,get,put,delete ai operation gula rakha hoi)

import { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import type { Iproduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  // /product -> GET, POST, PUT
  const url = req.url;
  const method = req.method;
  //get a singel product from a table
  const urlParams = url?.split("/");
  // ["", "products", "1"]
  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

  // console.log(id);

  //get all product
  if (url === "/products" && method === "GET") {
    // const products = [
    //     {
    //         id:1,
    //         name: "product-1",
    //         price: 20
    //     },{
    //         id:2,
    //         name: "product-2",
    //         price: 30,
    //         dx: 90
    //     }

    // ];

    const products = productService();

    try {
      sendResponse(res, true, 200, "product retrive succesfully", products);
    } catch (error) {
      sendResponse(res, true, 500, "Internal Server Error");
    }
  } else if (method === "GET" && id !== null) {
    try {
      const products = productService(); // [{},{},{}]
      const product = products.find((p: Iproduct) => p.id === id);
      // console.log(product);

      if (!product) {
        return sendResponse(res, false, 404, "product not found!");
      }
      sendResponse(res, true, 200, "product retrive succesfully", product);
    } catch (error) {
      sendResponse(res, true, 500, "Internal Server Error");
    }
  } else if (method === "POST" && url === "/products") {
    try {
      // "abcd" => "a", "b", "c", "d" => "abc"
      const body = await bodyParser(req);
      // console.log(body);
      const newProduct = {
        id: Date.now(),
        // spreade operator ?
        ...body,
      };
      // console.log(newProduct);
      // products[index] = {id: products[index].id, ...body};
      //8.19
      const products = productService(); // [{}, {}]
      products.push(newProduct); // [{}, {} {new product}]
      createProduct(products);

      sendResponse(res, true, 200, "product Created succesfully ", newProduct);
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  } else if (method == "PUT" && id !== null) {
    try {
      const body = await bodyParser(req);
      const products = productService(); // [{}, {}]
      const index = products.findIndex((p: Iproduct) => p.id === id);
      //er dara se product id thik ase ki na justify kore -1 holo=id is not found massage
      //onno gula holo my index er koto tomo te ase ta dekhai
      // console.log(index);
      if (index < 0) {
        return sendResponse(res, false, 404, "product not found! z");
        // res.writeHead(404, { "content-type": "application/json" }); //404 is created CURD number
        // res.end(
        //   JSON.stringify({
        //     message: "product not found",
        //     // data: newProduct,
        //   }),
        // );
      }
      // console.log(...body);
      // product => [{},{}]
      //product[1]

      products[index] = { id: products[index].id, ...body };

      createProduct(products);

      sendResponse(
        res,
        true,
        200,
        "product retrive succesfully 2",
        products[index],
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  } else if (method === "DELETE" && id !== null) {
    try {
      const products = productService();
      const index = products.findIndex((p: Iproduct) => p.id === id);
      if (index < 0) {
        return sendResponse(res, false, 404, "product not found! z");
      }
      // const arr = ["a", "b", "c"];
      // arr.splice(2, 1)
      // console.log(arr);
      // console.log(index);
      products.splice(index, 1);
      createProduct(products);
      //3:15
      sendResponse(res, true, 200, "product Delete succesfully");
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  }
};
export default productController;

// 5:47
