import time
from datetime import datetime

# 1. TABLA DE TRANSICIONES MEJORADA
# Representa el conocimiento de la máquina: "Si estoy en q0 y leo 'B', sigo buscando Bogota"
tabla_turing = {
    "BOGOTA": {"latitud": "4.7110° N", "longitud": "74.0721° O", "pais": "COLOMBIA", "offset": 0},
    "MADRID": {"latitud": "40.4168° N", "longitud": "3.7038° O", "pais": "ESPAÑA", "offset": 6},
    "TOKYO": {"latitud": "35.6895° N", "longitud": "139.6917° E", "pais": "JAPÓN", "offset": 14},
    "LONDRES": {"latitud": "51.5074° N", "longitud": "0.1278° O", "pais": "INGLATERRA", "offset": 5},
    "SIDNEY": {"latitud": "33.8688° S", "longitud": "151.2093° E", "pais": "AUSTRALIA", "offset": 15}
}

#Bogotá (Colombia)	        4.7110°  N	74.0721° O
#Madrid (España)	        40.4168° N	3.7038° O
#Tokio (Japón)	            35.6895° N	139.6917° E
#Londres (Reino Unido)	    51.5074° N	0.1278° O
#Sídney (Australia)	        33.8688° S	151.2093° E

def turing(entrada_usuario):
    """
    Función para la API: ejecuta la máquina de Turing y devuelve el resultado como diccionario.
    """
    cinta = list(entrada_usuario.upper()) + ["#"]
    cabezal = 0
    estado = "q_leyendo"
    palabra_acumulada = ""
    
    while estado != "HALT":
        simbolo_actual = cinta[cabezal]
        
        if simbolo_actual != "#":
            palabra_acumulada += simbolo_actual
            cabezal += 1
        else:
            estado = "q_verificando"
            
            if palabra_acumulada in tabla_turing:
                datos = tabla_turing[palabra_acumulada]
                now = datetime.now()
                hora_utc = now.hour
                minuto = now.minute
                hora_destino = (hora_utc + datos["offset"]) % 24
                
                def obtener_periodo(h):
                    if 6 <= h < 12: return "Mañana"
                    if 12 <= h < 18: return "Tarde"
                    return "Noche"
                
                return {
                    "ciudad": palabra_acumulada,
                    "pais": datos["pais"],
                    "hora": f"{hora_destino:02d}:{minuto:02d}",
                    "periodo": obtener_periodo(hora_destino),
                    "offset": datos["offset"]
                }
            else:
                return {"error": "Ciudad no encontrada en la base de datos"}
    
    return {"error": "Error en la ejecución"}

# Función original para simulación en consola
def ejecutar_maquina_turing(entrada_usuario):
    # La CINTA contiene la palabra más un símbolo de fin (BLANK)
    cinta = list(entrada_usuario.upper()) + ["#"]
    cabezal = 0
    estado = "q_leyendo"
    palabra_acumulada = ""
    
    print(f"\nConfiguración inicial de la cinta: {' '.join(cinta)}")
    print("-" * 45)

    # El ciclo continúa hasta que el estado sea HALT (parada)
    while estado != "HALT":
        simbolo_actual = cinta[cabezal]
        
        # Simulación visual del cabezal
        visualizacion = [" "] * len(cinta)
        visualizacion[cabezal] = "^"
        print(f"Cinta:  {' '.join(cinta)}")
        print(f"Cabeza: {' '.join(visualizacion)} (Estado: {estado})")
        time.sleep(0.5) # Pausa para ver el efecto de movimiento

        if simbolo_actual != "#":
            # La máquina está "escaneando" y acumulando en su memoria interna
            palabra_acumulada += simbolo_actual
            print(f"Acción: Leyendo '{simbolo_actual}', moviendo R (derecha)...")
            cabezal += 1
        else:
            # Hemos llegado al final de la palabra (#)
            print(f"\nAcción: Fin de palabra detectado. Verificando '{palabra_acumulada}'...")
            estado = "q_verificando"
            
            if palabra_acumulada in tabla_turing:
                datos = tabla_turing[palabra_acumulada]
                # Cálculo de hora lógica
                now = datetime.now()
                hora_utc = now.hour
                minuto = now.minute
                hora_destino = (hora_utc + datos["offset"]) % 24
                print(f"RESULTADO: Ciudad encontrada en la base de transiciones.")
                mostrar_reporte(datos, hora_destino, minuto)
                estado = "HALT"
            else:
                print("RESULTADO: Error 404 - Ciudad no definida en la tabla.")
                estado = "HALT"

def mostrar_reporte(datos, hora, minuto):
    def obtener_periodo(h):
        if 6 <= h < 12: return "Mañana"
        if 12 <= h < 18: return "Tarde"
        return "Noche"

    print("\n" + "="*30)
    print(f"   REPORTE GEOTEMPORAL")
    print("="*30)
    
    str_latitud = f"Latitud:{datos.get('latitud', '')}"
    str_longitud = f"Longitud:{datos.get('longitud', '')}"
    str_pais = f"País:{datos['pais']}"
    str_hora = f"Hora:{hora:02d}:{minuto:02d}"
    str_periodo = f"Periodo:{obtener_periodo(hora)}"
    str_offset = f"Offset:+{datos['offset']}h"

    lista_latitud = []
    lista_longitud = []
    lista_pais = []
    lista_hora = []
    lista_periodo = []
    lista_offset = []

    max_len = max(
        len(str_latitud), len(str_longitud), len(str_pais), 
        len(str_hora), len(str_periodo), len(str_offset)
    )
    cabezal = 0

    while cabezal < max_len:
        if cabezal < len(str_latitud):
            lista_latitud.append(str_latitud[cabezal])
        if cabezal < len(str_longitud):
            lista_longitud.append(str_longitud[cabezal])
        if cabezal < len(str_pais):
            lista_pais.append(str_pais[cabezal])
        if cabezal < len(str_hora):
            lista_hora.append(str_hora[cabezal])
        if cabezal < len(str_periodo):
            lista_periodo.append(str_periodo[cabezal])
        if cabezal < len(str_offset):
            lista_offset.append(str_offset[cabezal])
            
        print(f"Cabezal [{cabezal}]:")
        print(f"  Latitud: {lista_latitud}")
        print(f"  Longitud:{lista_longitud}")
        print(f"  País:    {lista_pais}")
        print(f"  Hora:    {lista_hora}")
        print(f"  Periodo: {lista_periodo}")
        print(f"  Offset:  {lista_offset}")
        print("-" * 30)
        
        time.sleep(0.3)
        cabezal += 1

if __name__ == "__main__":
    print("--- SIMULADOR DE MÁQUINA DE TURING GEOTEMPORAL ---")
    ciudad = input("Escriba la ciudad (Bogota, Madrid, Tokyo, etc): ").strip()
    if ciudad:
        ejecutar_maquina_turing(ciudad)
    else:
        print("Entrada vacía.")