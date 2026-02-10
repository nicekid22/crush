FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y curl zstd ca-certificates && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL https://ollama.com/install.sh | sh

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN ollama serve & sleep 10 && ollama pull llava:7b

EXPOSE 5000

CMD ["sh", "-c", "ollama serve & gunicorn --bind 0.0.0.0:$PORT --timeout 120 app:app"]
