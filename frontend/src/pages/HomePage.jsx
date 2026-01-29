import { VStack } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import React from "react";
import { useProductStore } from "../store/product";
import { useEffect } from "react";

const HomePage = () => {
  const { fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  return (
    <Container
      maxW="container.xl"
      py={12}
    >
      <VStack spacing={8}>
        <Text
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient={"to-b"}
        >
          Current Products (emoji)
        </Text>
      </VStack>
    </Container>
  );
};

export default HomePage;
