import { useEffect, useRef, useState } from 'react';
import SQLite from 'react-native-sqlite-storage'

SQLite.enablePromise(true);

const useCollegeDatabase = () => {

    const dbRef = useRef(null)
    const [dbCOllegeReady, setDbReady] = useState(false)

    const open = async () => {
        try {
            const db = await SQLite.openDatabase({
                name: 'database.db',
                location: "default"
            })
            dbRef.current = db
            await db.executeSql(
                `CREATE TABLE IF NOT EXISTS CollegeData(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                college TEXT NOT NULL UNIQUE,
                location TEXT NOT NULL
                )`
            )
            setDbReady(true)
        } catch (error) {
            return error
        }
    }

    const insertData = async (data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `INSERT INTO CollegeData (college, location) VALUES (?, ?)`,
                    [data.college, data.location]
                );
            }
        } catch (error) {
            return error
        }
    }

    const fetchCollegeData = async () => {
        try {
            if (dbRef.current) {
                const [results] = await dbRef.current.executeSql(
                    `SELECT * FROM CollegeData`
                );
                const colleges = []
                for (let i = 0; i < results.rows.length; i++) {
                    colleges.push(results.rows.item(i))
                }
                return colleges;
            }
        } catch (error) {
            return error;
        }
    }

    useEffect(() => {
        open()
    }, []);



    return { insertData, fetchCollegeData, dbCOllegeReady }

};

export default useCollegeDatabase;