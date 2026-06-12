import os
import urllib.request
import urllib.parse
import json
import re

# Asegurarse de que exista el directorio assets/audio_male
output_dir = "assets/audio_male"
os.makedirs(output_dir, exist_ok=True)

# Diccionario de audios a generar (8 dilemas con su situación y dos opciones reflexivas cada uno)
audios = {
    # Dilema 1
    "dilema_1": "Necesitas aprobar el examen para no perder la materia. Un compañero te ofrece las respuestas del mismo minutos antes de entrar. ¿Qué decides?",
    "dilema_1_opcion_1": "Priorizaste el resultado académico inmediato frente a la honestidad académica. ¿Tiene valor una calificación obtenida de esta manera?",
    "dilema_1_opcion_2": "Elegiste la integridad a pesar del riesgo de reprobar. ¿Vale más mantener los principios éticos que el rendimiento registrado en el historial?",

    # Dilema 2
    "dilema_2": "Un integrante de tu grupo no ha trabajado absolutamente nada en la entrega final, pero necesita aprobar la materia para conservar una beca de estudios crucial. ¿Qué haces?",
    "dilema_2_opcion_1": "Optaste por el altruismo y la empatía social. ¿Es moralmente justo con el resto de compañeros que sí dedicaron su esfuerzo?",
    "dilema_2_opcion_2": "Decidiste aplicar la equidad y justicia basada en el trabajo realizado. ¿Te hace corresponsable del potencial perjuicio en el futuro de tu compañero?",

    # Dilema 3
    "dilema_3": "Solo hay una vacante disponible para una prestigiosa práctica profesional. Tu mejor amigo y tú son los finalistas en el proceso de selección. ¿Qué haces?",
    "dilema_3_opcion_1": "Decidiste priorizar la relación personal sobre el beneficio individual. ¿Es compatible este nivel de altruismo con el crecimiento en el ámbito profesional?",
    "dilema_3_opcion_2": "Decidiste priorizar el interés individual legítimo de la competencia laboral. ¿Afecta esto la lealtad interpersonal fuera de las aulas?",

    # Dilema 4
    "dilema_4": "Encuentras en la red un trabajo de investigación antiguo que es casi perfecto para la asignación que debes entregar mañana por la mañana. ¿Qué decides?",
    "dilema_4_opcion_1": "Elegiste la eficiencia práctica ante un plazo vencido. ¿Cómo afecta esta práctica al desarrollo real de tus competencias de investigación?",
    "dilema_4_opcion_2": "Decidiste ceñirte a la autoría intelectual original. ¿Vale la pena el desgaste o reprobar por no entregar a tiempo con tal de ser honesto?",

    # Dilema 5
    "dilema_5": "Estás postulando a una beca de asistencia económica limitada. Durante el proceso, descubres que otro estudiante del grupo tiene necesidades financieras notablemente mayores que las tuyas. ¿Qué haces?",
    "dilema_5_opcion_1": "Mantuviste tu aspiración de apoyo basándote en tu derecho individual. ¿Es egoísmo o pragmatismo necesario en un sistema competitivo?",
    "dilema_5_opcion_2": "Renunciaste a un beneficio por un principio de justicia social. ¿Debe recaer esta responsabilidad distributiva en los estudiantes o en la institución?",

    # Dilema 6
    "dilema_6": "Un profesor de tu facultad califica de manera inconsistente e injusta, y muchos estudiantes se quejan en privado, pero nadie se atreve a formalizarlo por miedo a represalias. ¿Qué decides?",
    "dilema_6_opcion_1": "Asumiste el rol de liderazgo y defensa de derechos estudiantiles arriesgando tu estatus. ¿Es pragmático ser el mártir del grupo?",
    "dilema_6_opcion_2": "Priorizaste la autoprotección y la adaptación institucional. ¿Esta actitud pasiva perpetúa los abusos sistemáticos en la academia?",

    # Dilema 7
    "dilema_7": "Descubres de forma inequívoca que un compañero de clase muy cercano está haciendo trampa sistemáticamente en varios cursos clave para el perfil de egreso. ¿Qué decides?",
    "dilema_7_opcion_1": "Decidiste proteger el valor del título y la equidad académica frente al compañerismo. ¿Se destruye el tejido social estudiantil al actuar como vigilante?",
    "dilema_7_opcion_2": "Decidiste priorizar la privacidad y evitar conflictos. ¿Es cómplice el que calla de la devaluación del esfuerzo de los demás?",

    # Dilema 8
    "dilema_8": "Debido a tu situación, estudias y trabajas al mismo tiempo, pero la sobrecarga es tal que solo puedes cumplir de manera excelente una de las dos responsabilidades. ¿Qué decides?",
    "dilema_8_opcion_1": "Invertiste en tu capital de conocimiento futuro a costa de limitaciones financieras presentes. ¿Es viable económicamente para todos este sacrificio?",
    "dilema_8_opcion_2": "Decidiste priorizar la sustentabilidad material e independencia del presente. ¿Limita esto tu potencial de crecimiento profesional a largo plazo?"
}

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Content-Type': 'application/x-www-form-urlencoded'
}

print("Iniciando preparación del motor de voz para dilemas académicos...")
print(f"Los archivos se guardarán en: {os.path.abspath(output_dir)}")
print("Para comenzar la descarga masiva, ejecute este script desde la consola.")

def run_tts_generation():
    for name, text in audios.items():
        filepath = os.path.join(output_dir, f"{name}.mp3")
        if os.path.exists(filepath):
            print(f"[Omitido] {filepath} ya existe.")
            continue

        print(f"Generando {name}.mp3 con voz de Miguel...")
        
        # Remover etiquetas HTML en caso de que existan en las reflexiones de JS
        clean_text = re.sub(r'<\/?[^>]+(>|$)', '', text)
        
        success = False
        try:
            data = {
                "msg": clean_text,
                "lang": "Miguel",
                "source": "ttsmp3"
            }
            encoded_data = urllib.parse.urlencode(data).encode('utf-8')
            req = urllib.request.Request("https://ttsmp3.com/makemp3.php", data=encoded_data, headers=headers)
            
            with urllib.request.urlopen(req) as response:
                res_data = json.loads(response.read().decode('utf-8'))
                if "URL" in res_data:
                    mp3_url = res_data["URL"]
                    audio_req = urllib.request.Request(mp3_url, headers={'User-Agent': headers['User-Agent']})
                    with urllib.request.urlopen(audio_req) as audio_response:
                        with open(filepath, "wb") as f:
                            f.write(audio_response.read())
                    print(f"[Listo] Guardado en: {filepath}")
                    success = True
                else:
                    print(f"[Fallo] Respuesta inesperada del servidor de voz para {name}: {res_data}")
        except Exception as e:
            print(f"[Error] Fallo al generar audio para {name}: {e}")
            
        if not success:
            print(f"[Advertencia] Fallo ttsmp3, intentando fallback con Google Translate TTS para {name}...")
            try:
                # Fallback to Google Translate TTS
                encoded_text = urllib.parse.quote(clean_text)
                gtts_url = f"https://translate.google.com/translate_tts?ie=UTF-8&q={encoded_text}&tl=es&client=tw-ob"
                gtts_req = urllib.request.Request(gtts_url, headers={'User-Agent': headers['User-Agent']})
                with urllib.request.urlopen(gtts_req) as gtts_response:
                    with open(filepath, "wb") as f:
                        f.write(gtts_response.read())
                print(f"[Listo - Fallback] Guardado en: {filepath}")
                success = True
            except Exception as fallback_e:
                print(f"[Error - Fallback] Google Translate TTS también falló para {name}: {fallback_e}")
                
        if not success:
            print(f"[Advertencia] No se pudo generar el archivo {name}.mp3 de ninguna forma.")

if __name__ == "__main__":
    # La generación masiva se deja lista pero NO se autoejecuta por política del usuario.
    # Si desea ejecutarla localmente, descomente la siguiente línea o invoque la función.
    run_tts_generation()
