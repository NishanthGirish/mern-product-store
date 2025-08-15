import {Box, Button, Container, Heading, Input, useColorModeValue, useToast, VStack} from "@chakra-ui/react";
import {useState} from "react";
import {useProductStore} from "../store/product.js";


function CreatePage() {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: "",
    });
    const toaster = useToast();
    const {createProduct} = useProductStore();
    const handleAddProduct = async () => {
        const {success, message} = await createProduct(newProduct);
        if (!success) {
            toaster({
                position: "top-right",
                title: "Error",
                description: message,
                status: "error", // ✅ use a valid string
                duration: 5000,
                isClosable: true,
            });
        } else {
            toaster({
                position: "top-right",
                title: "Success",
                description: message,
                status: "success", // ✅ valid
                duration: 5000,
                isClosable: true,
            });
        }
        setNewProduct({name:"", price:"",image:"",});

    };

    return (
        <Container maxW={"container.sm"}>
            <VStack spacing={7}>
                <Heading as={"h1"} textAlign="center" size={"2xl"} mb={8}>
                    Create New Product
                </Heading>
                <Box w={"full"} bg={useColorModeValue("gray.50", "gray.800")}
                     p={6}
                     rounded={"lg"}
                     shadow={"md"}
                >
                    <VStack spacing={4}>
                        <Input
                        placeholder={"Product Name"}
                        name={"name"}
                        type={"text"}
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, [e.target.name]: e.target.value })}
                        />
                        <Input
                        placeholder={"Product Price"}
                        name={"price"}
                        type={"number"}
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, [e.target.name]: e.target.value })}
                        />
                        <Input
                        placeholder={"Product Image"}
                        name={"image"}
                        type={"text"}
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, [e.target.name]: e.target.value })}
                        />
                        <Button colorScheme={"blue"}
                        onClick={handleAddProduct}
                        w={"full"}
                        >
                        Add Product
                        </Button>
                    </VStack>
                </Box>
            </VStack>
        </Container>
    );
}
export default CreatePage;