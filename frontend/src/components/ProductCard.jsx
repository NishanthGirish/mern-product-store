import {
    Box,
    Heading,
    HStack,
    IconButton,
    useColorModeValue,
    Image,
    Text,
    useToast,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    VStack,
    Input,
    ModalFooter, Button
} from "@chakra-ui/react";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import {useProductStore} from "../store/product.js";
import {useState} from "react";

function ProductCard({product}){

    const textColor = useColorModeValue("gray.600", "gray.200");
    const bg = useColorModeValue("white", "gray.700");

    const {deleteProduct} = useProductStore();
    const toast = useToast();

    const {isOpen, onOpen, onClose} = useDisclosure();
    const [updatedProduct, setUpdatedProduct] = useState(product);

    async function handleDelete(pid){
        const {success, message} = await deleteProduct(pid);
        if(success){
            toast({
                status: "success",
                description: message,
                duration: 3000,
                isClosable: true,
            })
        }else {
            toast({
                status: "error",
                description: message,
                duration: 3000,
                isClosable: true,
            });
        }
    }
    const {updateProduct} = useProductStore();
    async function handleUpdateProduct(pid, updatedProduct){
        const {success, message} = await updateProduct(pid, updatedProduct);
        onOpen();
        if(!success){
            toast({
                title:"error",
                description: "Updated successfully",
                duration: 3000,
                isClosable: true,
                status: "error",
            });
        }else {
            toast({
                status: "success",
                description: message,
                duration: 3000,
                isClosable: true,
                title:"Success",
            });
        }
    }
    return (
        <Box shadow={"lg"}
        rounded={"lg"}
         overflow={"hidden"}
         transition={"all 0.3s ease-in-out"}
             _hover={{transform: "translateY(-5px)", shadow: "xl"}}
             bg={bg}
        >
        <Image src={product.image} alt={product.name} h={48} w={"full"} objectFit={"cover"} />
            <Box p={4}>
                <Heading
                as={"h3"}
                size={"md"}
                mb={2}
                >
                    {product.name}
                </Heading>
                <Text fontWeight={"bold"} fontSize={"xl"} color={textColor} mb={4}>
                    ${product.price}
                </Text>
                <HStack spacing={2}>
                    <IconButton icon={<FaEdit />} onClick={onOpen} colorScheme={"blue"} />
                    <IconButton icon={<MdDelete />} onClick={() => handleDelete(product._id)} colorScheme={"red"} />

                </HStack>
            </Box>
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />

                <ModalContent>
                    <ModalHeader>
                        Update Product
                    </ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={5}>
                            <Input  placeholder={"Product Name"} name={"name"}
                            value={updatedProduct.name}
                                    onChange={(e) => setUpdatedProduct({...updatedProduct, name: e.target.value})}
                            />
                            <Input  placeholder={"Product Price"} name={"price"} type={"number"}
                            value={updatedProduct.price}
                                    onChange={(e) => setUpdatedProduct({...updatedProduct, price: e.target.value})}
                            />
                            <Input  placeholder={"Product Image URL"} name={"image"}
                             onChange={(e) => setUpdatedProduct({...updatedProduct, image: e.target.value})}
                            value={updatedProduct.image}/>
                        </VStack>
                    </ModalBody>
                    <ModalFooter>
                        <Button colorScheme={"blue"} mr={3} onClick={() => handleUpdateProduct(product._id, updatedProduct)}>
                            Update
                        </Button>
                        <Button variant={"ghost"} onClick={onClose}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </ModalContent>

            </Modal>
        </Box>
    );
}

export default ProductCard;