import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 8,
        marginTop: 10
    },
    countBtnContaiiner: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    Heading: {
        color: "black",
        fontSize: 20,
        fontWeight: "bold",

    },
    countNumber: {
        fontSize: 13,
        color: "#B8B8B8",
    },
    newBtn: {
        backgroundColor: "#333333",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
    },
    newBtnRep:{
        backgroundColor:"red"
    },
    newBtnText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    searchBarContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    searchBoxContainer: {
        position: 'relative', 
        width: "90%",
        marginTop: 15,
    },
    searchicon: {
        position: 'absolute',
        left: 10,  
        top: 10, 
    },
    searchBox: {
        borderWidth: 1,
        borderColor: "#B8B8B8",
        borderRadius: 16,
        paddingLeft: 40, 
        width: "100%",
        height: 40, 
    },  
})

export default styles