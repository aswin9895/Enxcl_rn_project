import { useEffect, useRef, useState } from 'react';
import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const useStudentDatabase = () => {

    const dbRef = useRef(null)
    const [dbReady, setDbReady] = useState(false)

    // db and table create
    const open = async () => {
        try {
            const db = await SQLite.openDatabase({
                name: 'database.db',
                location: "default"
            });
            dbRef.current = db
            await db.executeSql(
                `CREATE TABLE IF NOT EXISTS StudentData(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profilePic TEXT,
                firstName TEXT NOT NULL,
                lastName TEXT NOT NULL,
                rollNo TEXT NOT NULL UNIQUE,
                course TEXT NOT NULL,
                college TEXT NOT NULL,
                joiningDate TEXT NOT NULL
                )`
            )
            setDbReady(true)
        } catch (error) {
            return error
        }
    }

    const dropTable = async () => {
        try {
          if (dbRef.current) {
            await dbRef.current.executeSql(
              `DROP TABLE IF EXISTS StudentData`
            );
            console.log("Table StudentData drpped successfully.");
          }
        } catch (error) {
          console.error("Error dropping table:", error);
          return error;
        }
      };


    // check if table created
    // const checkTable = async () => {
    //     try {
    //         if (dbRef.current) {
    //             const [results] = await dbRef.current.executeSql(
    //                 `SELECT name FROM sqlite_master WHERE type='table' AND name='StudentData'`
    //             );
    //             if (results.rows.length > 0) {
    //                 // console.log(" Table StudentData exists.");
    //             } else {
    //                 console.log(" Table StudentData does NOT exist.");
    //             }
    //         }
    //     } catch (error) {
    //         console.error("Error checking table existence", error);
    //     }
    // };

    // inserting to table

    const insertStudentData = async (data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `INSERT INTO StudentData (profilePic, firstName, lastName, rollNo, course, college, joiningDate) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [data.profilePic, data.firstName, data.lastName, data.rollNo, data.course, data.college, data.joiningDate]
                );
                console.log("Insert successful");
            }
        } catch (error) {
            console.error("Insert Error:", error);
            throw error
        }
    }

    // fetching from table
    const fetchStudentData = async () => {
        try {
            if (dbRef.current) {
                const [results] = await dbRef.current.executeSql(
                    `SELECT * FROM StudentData`
                );
                const students = []
                const rows = results.rows
                for (let i = 0; i < rows.length; i++) {
                    students.push(rows.item(i))
                }
                return students;
            }
        } catch (error) {
            return error
        }
    }

    // delete data
    const deleteData = async (id) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `DELETE FROM StudentData WHERE id = ?`,
                    [id]
                );
                console.log("Delete successful");
            }
        } catch (error) {
            return error;
        }
    }

    // get for edit
    const editData = async (id) => {
        try {
            if (dbRef.current) {
                const [results] = await dbRef.current.executeSql(
                    `SELECT * FROM StudentData WHERE id = ?`,
                    [id]
                )
                const student = results.rows.item(0)
                return student
            }
        } catch (error) {
            return error
        }
    }

    // update data
    const updateStudentData = async (id,data) => {
        try {
            if (dbRef.current) {
                await dbRef.current.executeSql(
                    `UPDATE StudentData SET 
                    profilePic = ?,
                    firstName = ?,
                    lastName = ?,
                    rollNo = ?,
                    course = ?,
                    college = ?,
                    joiningDate = ?
                    WHERE id = ?`,
                    [data.profilePic, data.firstName, data.lastName, data.rollNo, data.course, data.college, data.joiningDate, id]
                )
            }            
        } catch (error) {
            return error
        }
    }


    useEffect(() => {
        open()
        // .then(() => {
        //     checkTable();
            // dropTable();
        // });
    }, []);

    return { insertStudentData, fetchStudentData, deleteData, editData, updateStudentData, dbReady }
};

export default useStudentDatabase