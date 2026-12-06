# Listmonk with the kevocodes templates baked in. Building the image on every deploy makes a template
# change recreate the container; a bind mount would keep serving the copy loaded at startup.
FROM listmonk/listmonk:v6.2.0
COPY static /listmonk/static
