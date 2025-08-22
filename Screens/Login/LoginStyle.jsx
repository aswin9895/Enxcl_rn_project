import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 80
  },
  logoImg: {
    width: 50,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 30,
  },
  loginContainer: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'white',
    elevation: 9,
  },
  loginHeading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF9200',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    position: "relative",
    width: "100%",
    marginBottom: 15,
  },
  icon: {
    position: "absolute",
    top: 15,
    left: 15,
    zIndex:1,
    color:"#FF9200",
  },
  input: {
    height: 50,
    borderColor: '#cccccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 45, 
    paddingRight: 15,
    backgroundColor: 'white',
  },
  
  loginButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#FF9200',
    alignItems: 'center',
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorMessage: {
    color: "red",
    fontSize: 12,
    paddingBottom: 8,
    paddingTop: 0
  },
  frgtContainer:{
    marginTop:8
  },
  frgtText:{
    textAlign:"center",
    color:"#FF9200",
    textDecorationLine:"underline",
  },
});

export default styles