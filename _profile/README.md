![Jaren Bailon · AngheloBR · Debian, KVM y Linux](./banner.jpg)

<p align="center">
  <a href="https://anghelobr.github.io/"><strong>Portafolio</strong></a> &nbsp; · &nbsp;
  <a href="#cuaderno-de-laboratorio">Laboratorios</a> &nbsp; · &nbsp;
  <a href="#herramientas-que-uso">Herramientas</a> &nbsp; · &nbsp;
  <a href="#ruta-de-aprendizaje">Aprendizaje</a>
</p>

## Mi laboratorio cabe en una laptop

Terminé los estudios de **Redes y Seguridad Informática** y tengo pendiente la titulación. Busco mi primera oportunidad en **administración de servidores Linux**, en un puesto junior o de prácticas.

Uso Fedora con X11 y bspwm. Dentro de KVM levanto máquinas Debian para practicar, revisar servicios y documentar qué hice cuando algo falla.

<details>
<summary><strong>Cómo está montado mi laboratorio</strong></summary>

| Componente | Mi configuración |
| --- | --- |
| Equipo | Lenovo IdeaPad 1 15ACL7 · Ryzen 7 5700U |
| Sistema anfitrión | Fedora · X11 · bspwm |
| Virtualización | KVM · antes utilicé VirtualBox y VMware |
| Máquinas de práctica | Debian · APT · systemd |
| Programación | Python básico a intermedio · fundamentos de Bash, Git y Rust |

</details>

### Cuaderno de laboratorio

| Pregunta | Práctica |
| --- | --- |
| ¿Por qué falla la resolución de nombres? | [DNS en Debian](https://anghelobr.github.io/lab-001-dns.html) |
| ¿Cómo conecto mi PC a un VPS? | [Túnel con WireGuard](https://anghelobr.github.io/lab-002-vpn.html) |
| ¿Qué reviso en un servidor recién instalado? | [Configuración inicial de Debian 13](https://anghelobr.github.io/lab-003-hardening.html) |
| ¿Cómo comparto archivos en la red local? | [NAS con Samba](https://anghelobr.github.io/lab-004-nas.html) |
| ¿Dónde configuro los repositorios de APT? | [sources.list para Debian 13](https://anghelobr.github.io/debian-13-sources.html) |

<details>
<summary><strong>Una práctica por dentro · Cuando Debian deja de resolver nombres</strong></summary>

El error `Temporary failure in name resolution` aparece al intentar actualizar paquetes. En esta práctica reviso qué servidor DNS usa el sistema, documento una corrección temporal en `/etc/resolv.conf` y explico cómo mantener la configuración con `systemd-resolved`.

[Leer la práctica 001 →](https://anghelobr.github.io/lab-001-dns.html)

</details>

### Herramientas que uso

Estoy empezando con **Rust**. Usé IA para generar el código de estas herramientas y las probé en mi entorno para resolver necesidades concretas.

- [**nobusy**](https://github.com/AngheloBR/nobusy-tui) · Identificar el proceso que ocupa un puerto.
- [**nosleep**](https://github.com/AngheloBR/nosleep-tui) · Mantener la laptop activa durante una tarea.
- [**nodirt**](https://github.com/AngheloBR/nodirt-tui) · Bloquear el teclado y el ratón mientras los limpio en X11.
- [**nostray**](https://github.com/AngheloBR/nostray-tui) · Registrar sesiones de concentración en la terminal.

### Ruta de aprendizaje

- **Ahora** · Practico la administración de Debian y sigo aprendiendo Python, Bash y Rust.
- **Siguiente laboratorio** · Quiero montar una red virtual con Debian como router y estudiar qué ocurre desde que un cliente pide una dirección por DHCP hasta que resuelve un nombre por DNS.
- **Después** · Practicar NAT y comparar la gestión de paquetes con APT en Debian y DNF en Rocky Linux o AlmaLinux.

<details>
<summary>English · About me</summary>

I completed my studies in Networking and Information Security and am awaiting my formal qualification. I’m looking for a junior role or internship in Linux server administration.

I run Debian virtual machines on Fedora with KVM. My lab notes are in Spanish. I’m a Rust beginner and used AI to generate code for the four terminal tools above, which I tested in my own workflow.

</details>
