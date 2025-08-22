import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    headingText: {
        fontSize: 30,
        fontWeight: "bold",
        color: "black",
        marginTop: 15,
    },
    labeltext: {
        fontSize: 16,
        marginVertical: 10,
        marginHorizontal: 0,
        color: "black",
        fontWeight: "normal",
    },
    pickerContainer: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#B8B8B8",
        borderRadius: 5,
        marginBottom: 10,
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
    buttonText: {
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
    },
    cancelBtn: {
        backgroundColor: "rgba(128, 128, 128, 0.174)",
        borderWidth: 1,
        borderColor: "#B8B8B8",
        paddingVertical: 8,
        paddingHorizontal: 18,
    },
    cancelBtnText: {
        color: "black",
    },
    errorText:{
        color: "red",
        fontSize: 12,
        paddingBottom: 8,
        paddingTop: 0
    }
})

export default styles;