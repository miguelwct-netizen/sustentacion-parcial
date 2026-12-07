paso 1: buscamos la ruta donde se va a crear la carpeta entramos a documentos disco local C
C:\xampp\htdocs
se crea una carpeta que la podemos llamar sustentacion_parcial
C:\xampp\htdocs\sustentacion_parcial
esta es la ruta.

en esta carpeta se abre la terminal en powershell y se clona el repositorio atraves del siguiente comando.
git clone  https://github.com/miguelwct-netizen/parcial-.git le damos enter y esto extrae el repositorio
con este paso el repositorio ya queda clonado

paso 2: en visual con cd abrimos C:\xampp\htdocs\sustentacion parcial\parcial->
esta seria la ruta guardada nuestro proyecto llamado parcial-

ejecutamos (control + ñ) esto abrira una terminal en el proyecto lo que despues haremos es descargar las dependencias que faltan
nos abrira la siguiente ruta si no abre la abrimos manual con cd parcial- para que quede en la carpeta correcta 

en la terminal ejecutamos (npm install) este comando descarga las dependencias nos tendria que quedar algo asi 

added 94 packages, and audited 95 packages in 5s

38 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities.

Paso 3: Dercargar o importar base de datos  eso estara ubicado en la siguiente ruta
C:\xampp\htdocs\sustentacion_parcial\parcial-\schema.sql
necesitamos que descargue la base de datos  para que la api funcione la base de datos quedara con el siguiente nombre parcial-_auth.

Paso 4: (Copy-Item .env.example .env)  con este comando ejecutamos una copia del archivo .env donde vamos a configurar la bases de datos poner contraseña y usuario si su mysql tiene contraseña y demas.
comfiguramos esto con nuestro usuario y demas.
DB_USER=root
DB_PASSWORD=mi_clave_super_secreta
DB_NAME=evapost_auth.

Paso 5: Dentro de la terminal del proyecto ejecutamos (nmp run dev) esto es para validar que las api quedo funcionando corectamente, adicional a esto tambien tenemos que validar que XAMMP  este corriendo correctamente

paso 6: Ahora vamos a entrar a postman y vamos a inportar las (Postman Collection) esto es para ejecutar todas las funciobalidades de la  api  en la parte superior izquierda entramos a (file) luego (import) luego (file) aqui nos tocara uno por uno importar este archivo.
Parcial-API.postman_collection.json

paso final 
Si no los encuentran estas serian las rutas correctas para encontrarlos.

c:\xampp\htdocs\sustentacion_parcial\parcial-\postman\Parcial-API.postman_collection.json
c:\xampp\htdocs\sustentacion_parcial\EVAPOST\postman\EVAPOST.postman_environment.json

Al importar estos archivos abrimos postamn y ya podriamos  hacer las pruebas corespondientes a la evaluacion.

Para empezar  con las pruebas de postman primero entramos a  (login) luego le damos (send) para generar el token ya que si no generamos primero el token al no estar activo por desirlo asi no nos dejaria hacer las pruebas como listar, crear y demas.