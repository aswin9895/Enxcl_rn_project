import { useEffect, useRef, useState } from 'react'
import SQLite from 'react-native-sqlite-storage'

SQLite.enablePromise(true)

const useResultDatabase = () => {

    const dbRef = useRef()
    const [dbReady, setDbReady] = useState(false)

    const open = async () => {
        try {
            const db = await SQLite.openDatabase({
                name: "database.db",
                location: "default"
            });
            dbRef.current = db;
            await db.executeSql(
                `CREATE TABLE IF NOT EXISTS ResultData(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            college TEXT NOT NULL,
            course TEXT NOT NULL,
            student TEXT NOT NULL,
            rollNo TEXT NOT NULL,
            score INTEGER NOT NULL
            )`
            );
            setDbReady(true)
        } catch (error) {
            return error
        }
    }

    const insertData = async (data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `INSERT INTO ResultData (college, course, student, rollNo, score) VALUES (?, ?, ?, ?, ?)`,
                    [data.college, data.course, data.student, data.rollNo, Number(data.score)]
                );
            }
        } catch (error) {
            return error
        }
    }

    const fetchData = async () => {
        try {
            if (dbRef.current) {
                const [results] = await dbRef.current.executeSql(
                    `SELECT * FROM ResultData`
                );
                const result = [];
                for (let i = 0; i < results.rows.length; i++) {
                    result.push(results.rows.item(i))
                }
                return result;
            }
        } catch (error) {
            return error;
        }
    }

    const deleteData = async (id) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `DELETE FROM ResultData WHERE id = ?`,
                    [id]
                );
            }
        } catch (error) {
            return error;
        }
    }

    const editData = async (id) => {
        try {
            if (dbRef.current) {
                const [results] = await dbRef.current.executeSql(
                    `SELECT * FROM ResultData WHERE id = ?`,
                    [id]
                )
                const result = results.rows.item(0)
                return result;
            }
        } catch (error) {
            return error;
        }
    }

    const updateData = async (id, data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `UPDATE ResultData SET 
                    college = ?, 
                    course = ?, 
                    student = ? ,
                    rollNo = ? ,
                    score = ? 
                    WHERE id = ?`,
                    [data.college, data.course, data.student, data.rollNo, data.score, id]
                )
            }
        } catch (error) {
            return error;
        }
    }

    useEffect(() => {
        open()
    }, []);

    return { insertData, fetchData, deleteData, editData, updateData, dbReady }

}

export default useResultDatabase