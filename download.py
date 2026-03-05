import urllib.request
import os
import ssl

# Ignore SSL errors if any
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

os.makedirs('images', exist_ok=True)
urls = [
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/641210940_17861456964608765_5733469412291458551_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=PxtcpXPQ1GoQ7kNvwG2MnZL&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfxzQGfbosV9n6xPZUsHF7hJTWSESZbREtDfBmrWv20-Ew&oe=69AF1096&_nc_sid=8b3546',
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/641850761_17861448468608765_8388587458848981141_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=MkcAlV18eEsQ7kNvwH-yJWR&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afw-rDSW3LEOhltJaNnMPH4RviGE-5uS3sbwjeaLZVJARw&oe=69AEFC82&_nc_sid=8b3546',
    'https://instagram.fyei6-2.fna.fbcdn.net/v/t51.82787-15/630256187_17858259555608765_306313181580304925_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_ht=instagram.fyei6-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QGEccqboIjQ278rWOv7W_9WhpC_FKMiTQmeXjZ0frdTr3UzGoBQOaO8dy34yMst88w&_nc_ohc=GR9dBFmU5qwQ7kNvwHVldRG&_nc_gid=kFatsUJ6dLKRFCOajY2yNA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afx9R8j9xqyN80b0MfyWGHYgA1GKgmgI8NdF7KEEgncI_A&oe=69AF2786&_nc_sid=8b3546'
]

for i, url in enumerate(urls, 1):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, context=ctx) as response:
            with open(f'images/insta_{i}.jpg', 'wb') as f:
                f.write(response.read())
        print(f'Successfully downloaded insta_{i}.jpg')
    except Exception as e:
        print(f'Error downloading {i}: {e}')
