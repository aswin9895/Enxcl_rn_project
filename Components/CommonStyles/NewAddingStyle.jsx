import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "rgb(255, 255, 255)",
    },
    headingText: {
        fontSize: 30,
        fontWeight: "bold",
        color: "black",
        marginTop: 15,
    },
    parentImgContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 20
    },
    imageContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 8,
        width: 150
    },
    image: {
        width: 120,
        height: 120
    },
    textLabel: {
        fontSize: 16,
        marginVertical: 10,
        marginHorizontal: 0,
        color: "black",
        fontWeight: "normal",
    },
    textInput: {
        width: "100%",
        paddingVertical: 8,
        paddingHorizontal: 15,
        color: "black",
        borderWidth: 1,
        borderColor: "#B8B8B8",
        fontSize: 16,
        borderRadius: 5,
        marginBottom: 10,
    },
    errorText: {
        color: "red",
        fontSize: 12,
        paddingBottom: 8,
        paddingTop: 0
    },
    pickerContainer: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#B8B8B8",
        borderRadius: 5,
        marginBottom: 10,
    },
    dateContainer: {
        borderWidth: 1,
        borderColor: "#B8B8B8",
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
        position: 'relative',
        width: "100%",
    },
    dateInput: {
        color: "black",
        fontSize: 16,
    },
    searchicon: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    picker: {
        color: "black",
        fontSize: 16,
    },
    btnContainer: {
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        flexDirection: "row"
    },
    actionBtn: {
        marginTop: "4%",
        backgroundColor: "#333333",
        paddingVertical: 8,
        paddingHorizontal: 20,
        width: "40%"
    },
    cancelBtn: {
        backgroundColor: "rgba(128, 128, 128, 0.174)",
        borderWidth: 1,
        borderColor: "#B8B8B8",
        paddingVertical: 8,
        paddingHorizontal: 18,
    },
    buttonText: {
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
    },
    cancelBtnText: {
        color: "black",
    },
})

export default styles