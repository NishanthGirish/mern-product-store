import {Button, Container, Flex, HStack, Text, useColorMode} from "@chakra-ui/react";
import {Link} from "react-router-dom";
import {AddIcon, MoonIcon} from "@chakra-ui/icons";


function Navbar() {
    const {colorMode, toggleColorMode} = useColorMode();
    return (
        <Container maxW={'100vw'} px={4}>
            <Flex
            h={16}
            alignItems={'center'}
            justifyContent={'space-between'}
            flexDir={{
                base: 'column',
                sm: 'row',
            }}
            >
                <Text
                fontSize={{base: "22", sm: "28"}}
                fontWeight={"bold"}
                textTransform={"uppercase"}
                textAlign={"center"}
                bgGradient={"linear(to-r, cyan.400, blue.500)"}
                bgClip={"text"}

                >
                    <Link to={"/"}>Product Store 🚀</Link>
                </Text>

                <HStack spacing={2} alignItems={"center"}>
                    <Link to={"/create"}>
                        <Button>
                            <AddIcon fontSize={20} />
                        </Button>

                    </Link>
                    <Button onClick={toggleColorMode}>
                        {colorMode === "light" ? <MoonIcon fontSize={20}  color={"white"}/> : <MoonIcon fontSize={20}  color={"black"}/>}

                    </Button>
                </HStack>
            </Flex>
        </Container>
    )
}
export default Navbar;