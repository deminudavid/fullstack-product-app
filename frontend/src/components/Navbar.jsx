import React from "react";
import {
  Container,
  Flex,
  Text,
  Button,
  HStack,
  useColorMode,
} from "@chakra-ui/react";
import { PlusSquareIcon } from "@chakra-ui/icons";
import { Link } from "react-router-dom";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Container
      maxW="1140px"
      px={4}
    >
      <Flex
        h={16}
        align="center"
        justify="space-between"
        flexDir={{ base: "column", sm: "row" }}
        gap={{ base: 2, sm: 0 }}
      >
        <Text
          fontSize="lg"
          fontWeight="bold"
        >
          <Link to="/">🛒 Product Store</Link>
        </Text>

        <HStack spacing={3}>
          <Link to="/create">
            <Button
              leftIcon={<PlusSquareIcon />}
              colorScheme="teal"
              size="sm"
            >
              Add Product
            </Button>
          </Link>

          <Button
            onClick={toggleColorMode}
            variant="ghost"
          >
            {colorMode === "light" ? <IoMoon /> : <LuSun />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
