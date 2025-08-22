import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "rgb(255, 255, 255)",
        marginTop: 15,
    },
    itemContainer: {
        backgroundColor: '#fff',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        elevation: 4,
    },
    listItems: {
        color: '#2d2d2d',
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 5,
        lineHeight: 25,
    },
    listItemValue: {
        color: '#333',
        fontWeight: "normal"
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    //   pagination
    paginationContainer: {
        paddingVertical: 8,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row"
    },
    pageBtnContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row"
    },
    pages: {
        fontSize: 14,
        color: "#B8B8B8",
        width: "100%",
        fontWeight: "normal",
        marginRight: 15,
    },
    pageBtn: {
        borderWidth: 1,
        borderColor: "#B8B8B8",
        marginVertical: 0,
        marginHorizontal: 2,
        paddingVertical: 2,
        paddingHorizontal: 7,
        backgroundColor: "#F7F7F7",
    },
    pageBtnText: {
        color: "#B8B8B8",
        fontSize: 16,
    },
    etcContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row"
    },
    etcColumns: {
        marginVertical: 0,
        marginHorizontal: 5,
        width: 10,
        height: 10,
        borderWidth: 1,
        borderColor: "#B8B8B8",
        backgroundColor: "#F7F7F7",
    },
    active: {
        backgroundColor: "rgba(36, 36, 36, 0.778)",
    },
    // edit and delete Btn
    btnContainer: {
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        flexDirection: "row"
    },
    actionBtn: {
        marginTop: "4%",
        backgroundColor: "green",
        paddingVertical: 8,
        paddingHorizontal: 8,
        width: "30%",
        borderRadius: 8,
        alignItems: "center",
    },
    deleteBtn: {
        backgroundColor: "red",
    },
});

export default styles;
