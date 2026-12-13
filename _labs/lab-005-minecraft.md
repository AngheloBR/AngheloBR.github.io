---
title: "Lab 005 · Servidor de Minecraft en Debian — Jaren Bailon"
description: "Práctica propuesta para alojar Minecraft Java Edition en una VM Debian 13, administrar el servicio con systemd y respaldar el mundo."
order: 5
nav_title: "Lab 005 · Minecraft"
crumb: "Lab 005"
badge: "Lab 005 · Práctica propuesta"
heading: 'Servidor de <span class="accent">Minecraft</span> en Debian'
intro: "El reto es reiniciar la máquina virtual, volver a entrar desde Fedora y encontrar el mundo tal como lo dejaste."
card_order: 5
card_type: "Lab 005"
card_is_lab: true
card_tags: ["minecraft", "java", "systemd"]
card_title: "Minecraft on Debian"
card_desc: "Proposed lab · Run a Java Edition server in a VM, inspect its logs and back up the world."
card_title_es: "Minecraft en Debian"
card_desc_es: "Práctica propuesta · Ejecuta un servidor Java Edition en una VM, consulta sus registros y respalda el mundo."
---
## <span class="step-num">01</span> Preparar el entorno

Usa una VM nueva con Debian 13 para amd64 y acceso a Internet por la red NAT de KVM. Como punto de partida, asigna 2 CPU virtuales, 4 GiB de RAM y 12 GiB de disco si el equipo anfitrión tiene margen. Ejecuta los comandos en la VM con un usuario con sudo. El cliente se ejecutará en Fedora.

Esta guía fija **Java Edition 1.21.11 y OpenJDK 21** para que puedas repetir el ejercicio con las mismas versiones. No mezcles el servidor con un cliente Bedrock ni con otra versión de Java Edition.

> Mantén la práctica en la red privada de la VM. No reenvíes puertos del router. Antes de usar otra versión, comprueba sus requisitos de Java.
{: .note .note-warning}

```bash
sudo apt update
sudo apt install openjdk-21-jre-headless curl ca-certificates
/usr/lib/jvm/java-21-openjdk-amd64/bin/java -version
ip -br -4 addr
```

Anota la IPv4 privada de la interfaz de la VM. En los ejemplos se usa `192.168.122.45`. Sustitúyela por la tuya. Para conservarla tras reiniciar, reserva esa dirección en el DHCP de la red virtual.

## <span class="step-num">02</span> Descargar y verificar el servidor

Crea una cuenta de servicio sin inicio de sesión. El JAR quedará en una carpeta administrada por root y el mundo en otra donde sí podrá escribir el servicio.

```bash
sudo useradd --system --user-group --home-dir /var/lib/minecraft --shell /usr/sbin/nologin minecraft
sudo install -d -m 0755 /opt/minecraft
sudo install -d -o minecraft -g minecraft -m 0750 /var/lib/minecraft
```

El enlace procede de la [publicación oficial de Java Edition 1.21.11](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-11). La comprobación compara los bytes descargados con el archivo de esta práctica. Si falla, detente.

```bash
curl -fL https://piston-data.mojang.com/v1/objects/64bb6d763bed0a9f1d632ec347938594144943ed/server.jar -o server.jar &&
echo 'f83b8e093865806f931c7e34aae41b177d4c076335263dd124c75d6d65dd1726  server.jar' | sha256sum -c - &&
sudo install -m 0644 server.jar /opt/minecraft/server.jar
```

## <span class="step-num">03</span> Configurar la partida

Genera los archivos iniciales sin abrir una partida.

```bash
sudo -u minecraft sh -c 'cd /var/lib/minecraft && /usr/lib/jvm/java-21-openjdk-amd64/bin/java -Xms512M -Xmx2G -jar /opt/minecraft/server.jar --initSettings'
sudo -u minecraft nano /var/lib/minecraft/server.properties
```

Modifica las entradas existentes. La distancia de simulación y el límite de jugadores son valores de partida para una VM pequeña.

```properties
server-ip=192.168.122.45
server-port=25565
online-mode=true
white-list=true
enforce-whitelist=true
max-players=4
view-distance=6
simulation-distance=4
```

Lee el [acuerdo de licencia de Minecraft](https://aka.ms/MinecraftEULA). Solo si lo aceptas, abre `eula.txt` y cambia `eula=false` por `eula=true`. Si no lo aceptas, termina aquí.

```bash
sudo -u minecraft nano /var/lib/minecraft/eula.txt
```

## <span class="step-num">04</span> Autorizar al jugador

Inicia el servidor en primer plano. La primera generación del mundo puede tardar. Espera a ver `Done`.

```bash
sudo -u minecraft sh -c 'cd /var/lib/minecraft && exec /usr/lib/jvm/java-21-openjdk-amd64/bin/java -Xms512M -Xmx2G -jar /opt/minecraft/server.jar nogui'
```

En la **consola de Minecraft**, sustituye el nombre de ejemplo por tu usuario de Java Edition. Comprueba la lista y detén el proceso antes de pasar a systemd.

```text
whitelist add TuNombreDeJugador
whitelist list
stop
```

## <span class="step-num">05</span> Crear el servicio de systemd

Abre `sudo nano /etc/systemd/system/minecraft.service` y guarda este contenido.

```ini
[Unit]
Description=Minecraft Java Edition
Wants=network-online.target
After=network-online.target

[Service]
User=minecraft
Group=minecraft
WorkingDirectory=/var/lib/minecraft
ExecStart=/usr/lib/jvm/java-21-openjdk-amd64/bin/java -Xms512M -Xmx2G -jar /opt/minecraft/server.jar nogui
Restart=on-failure
RestartSec=10s
TimeoutStopSec=120s
SuccessExitStatus=143
NoNewPrivileges=true
PrivateTmp=true
ProtectHome=true
UMask=0027

[Install]
WantedBy=multi-user.target
```

Valida la unidad y habilita el inicio automático.

```bash
sudo systemd-analyze verify /etc/systemd/system/minecraft.service &&
sudo systemctl daemon-reload &&
sudo systemctl enable --now minecraft
```

## <span class="step-num">06</span> Verificar desde Fedora

En Debian, revisa el proceso, los registros y el puerto de escucha. Espera a que el mundo termine de cargar.

```bash
systemctl is-active minecraft
sudo journalctl -u minecraft -n 30 --no-pager
sudo ss -ltnp 'sport = :25565'
```

Desde Fedora, abre **Java Edition 1.21.11 → Multijugador → Conexión directa**. Introduce la dirección privada de tu VM con el puerto, por ejemplo `192.168.122.45:25565`.

- **No escucha el puerto.** Revisa el registro y confirma que la dirección de `server-ip` pertenece a la VM.
- **La conexión expira.** Comprueba la red virtual y que el cortafuegos de Debian permita TCP 25565 desde la IP privada del anfitrión.
- **El jugador no está autorizado.** Revisa el nombre de la lista de acceso y que el cliente tenga la sesión iniciada.

Coloca un bloque reconocible, sal de la partida y reinicia la VM desde el gestor de máquinas virtuales. Comprueba que puedes volver a entrar sin iniciar el servicio manualmente.

## <span class="step-num">07</span> Respaldar el mundo

Avisa a los jugadores. Durante la copia, el servidor quedará fuera de línea. Comprueba primero que hay espacio suficiente. El archivo incluye el mundo, la configuración y las listas de jugadores.

```bash
sudo du -sh /var/lib/minecraft
df -h /var/backups
```

```bash
(
  set -eu
  file="/var/backups/minecraft-$(date +%Y%m%d-%H%M%S).tar.gz"
  sudo systemctl stop minecraft
  trap 'sudo systemctl start minecraft' EXIT
  sudo tar -C /var/lib/minecraft -czf "$file" .
  sudo chmod 600 "$file"
  sudo tar -tzf "$file" | grep -Fx './world/level.dat'
  echo "$file"
)
systemctl is-active minecraft
```

> El listado confirma que el archivo contiene los datos principales del mundo. Para comprobar que se puede restaurar, guarda una copia fuera de la VM y pruébala en otra máquina aislada antes de depender de ella.
{: .note .note-info}

**Evidencia para el portafolio.** Guarda una captura de la partida después del reinicio, el estado del servicio y el resultado de la comprobación del respaldo. Oculta direcciones privadas y nombres de jugadores antes de publicarlos.
