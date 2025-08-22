import { useEffect, useRef, useState } from 'react';
import SQLite from 'react-native-sqlite-storage'

SQLite.enablePromise(true);

const useCourseDatabase = () => {

    const dbRef = useRef(null)
    const [dbReady, setDbReady] = useState(false)

    const open = async () => {
        try {
            const db = await SQLite.openDatabase({
                name: 'database.db',
                location: "default"
            })
            dbRef.current = db
            await db.executeSql(
                `CREATE TABLE IF NOT EXISTS CourseData(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                course TEXT NOT NULL,
                duration INTEGER NOT NULL,
                college TEXT NOT NULL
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
                    `INSERT INTO CourseData (course,duration,college) VALUES (?, ?, ?)`,
                    [data.course, Number(data.duration), data.college]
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
                    `SELECT * FROM CourseData`
                );
                const courses = []
                for (let i = 0; i < results.rows.length; i++) {
                    courses.push(results.rows.item(i))
                }
                return courses;
            }
        } catch (error) {
            return error;
        }
    }

    const deleteData = async (id) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `DELETE FROM CourseData WHERE id = ?`,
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
                    `SELECT * FROM CourseData WHERE id = ?`,
                    [id]
                )
                const course = results.rows.item(0)
                return course;
            }
        } catch (error) {
            return error;
        }
    }

    const updateData = async (id, data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `UPDATE CourseData SET 
                    course = ?, 
                    duration = ?, 
                    college = ? 
                    WHERE id = ?`,
                    [data.course, data.duration, data.college, id]
                )
            }
        } catch (error) {
            return error;
        }
    }

    useEffect(() => {
        open()
    }, [])

    return { insertData, fetchData, deleteData, editData, updateData, dbReady }

};

export default useCourseDatabase;