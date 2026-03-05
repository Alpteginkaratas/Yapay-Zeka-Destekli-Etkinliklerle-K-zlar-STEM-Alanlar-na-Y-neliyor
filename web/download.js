const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = [
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/641210940_17861456964608765_5733469412291458551_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=PxtcpXPQ1GoQ7kNvwG2MnZL&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfxzQGfbosV9n6xPZUsHF7hJTWSESZbREtDfBmrWv20-Ew&oe=69AF1096&_nc_sid=8b3546',
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/641850761_17861448468608765_8388587458848981141_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=MkcAlV18eEsQ7kNvwH-yJWR&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afw-rDSW3LEOhltJaNnMPH4RviGE-5uS3sbwjeaLZVJARw&oe=69AEFC82&_nc_sid=8b3546',
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/630256187_17858259555608765_306313181580304925_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=GR9dBFmU5qwQ7kNvwHVldRG&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afx9R8j9xqyN80b0MfyWGHYgA1GKgmgI8NdF7KEEgncI_A&oe=69AF2786&_nc_sid=8b3546'
];

const imgDir = path.join(__dirname, 'images');
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir);
}

urls.forEach((url, index) => {
    https.get(url, (res) => {
        const filePath = path.join(imgDir, `insta_real_${index + 1}.jpg`);
        const fileStream = fs.createWriteStream(filePath);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
            fileStream.close();
            console.log(`Downloaded image ${index + 1}`);
        });
    }).on('error', (err) => {
        console.error(`Error downloading image ${index + 1}:`, err);
    });
});
