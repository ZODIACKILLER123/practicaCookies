from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import json

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

@app.get("/inicio", response_class=HTMLResponse)
def inicio(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

# Save cookies with python
@app.get("/getColor")
async def getColor(request: Request):
    color = request.cookies.get("color")
    return JSONResponse({"color": color})

@app.get("/getFont")
async def getFont(request: Request):
    font = request.cookies.get("font")
    return JSONResponse({"font": font})

@app.post("/setColor/{color}")
async def setColor(color: str, response: Response):
    response = JSONResponse({"message": "color saved :D nice"})
    response.set_cookie(key="color", value=color, max_age=60*60)
    return response

@app.post("/setFont/{font}")
async def setFont(font: str, response: Response):
    response = JSONResponse({"message": "font changed :D nice"})
    response.set_cookie(key="font", value=font, max_age=60*60*60)
    return response

@app.post("/visited")
async def visited(request: Request):
    data = await request.json()
    url = data.get("url")
    text = data.get("text")
    icon = data.get("icon")

    historial = request.cookies.get("historial", "[]")
    historial = json.loads(historial)

    new = {"url": url, "text": text, "icon": icon}
    if new not in historial:
        historial.append(new)

    resp = JSONResponse(content={"historial": historial})
    resp.set_cookie(key="historial", value=json.dumps(historial), max_age=3600, httponly=False)
    return resp

@app.get("/history")
async def history(request: Request):
    historial = request.cookies.get("historial", "[]")
    historial = json.loads(historial)
    return JSONResponse(content={"historial": historial})