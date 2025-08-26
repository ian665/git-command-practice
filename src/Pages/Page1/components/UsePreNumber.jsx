import React, { use } from "react";
import { useRef, useEffect } from "react";

export const usePreNumber = (number) => {
  const preNumber = useRef(0);
  useEffect(() => {
    preNumber.current = number;
    console.log("usePreNumber", preNumber.current);
  }, [number]);
  return preNumber.current;
};
