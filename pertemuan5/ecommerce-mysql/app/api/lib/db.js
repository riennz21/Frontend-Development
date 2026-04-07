import mysql from 'mysql2/promise';

export async function query(sql, values) {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'dzaky1001',
        database: 'ecommerce'
    });
    const [rows] = await connection.execute(sql, values);
    return rows;

}