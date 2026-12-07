PYTHON := $(CURDIR)/venv/bin/python
PYTHONPATH := $(CURDIR)/app:$(CURDIR)
LOG_DIR := $(CURDIR)/logs

.PHONY: test evaluate ingest worker server frontend-install frontend app down

test:
	PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m pytest tests/

evaluate:
	@mkdir -p $(LOG_DIR)
	@TS=$$(date +%Y%m%d-%H%M%S) && LOG_FILE="$(LOG_DIR)/run-$$TS.log" && echo "Logging evaluate run to $$LOG_FILE" && PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m app.evaluation.evaluate 2>&1 | tee "$$LOG_FILE"

ingest:
	PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m app.rag.ingestion.index

worker:
	cd app && PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m app.rag.queues.worker

server:
	cd app && PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m rag.main

frontend-install:
	cd frontend && npm install

frontend:
	cd frontend && npm run dev

app: frontend-install
	@cd app && PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m rag.main > /tmp/sentinelrag-server.log 2>&1 &
	@cd app && PYTHONPATH="$(PYTHONPATH)" $(PYTHON) -m app.rag.queues.worker > /tmp/sentinelrag-worker.log 2>&1 &
	@cd frontend && npm run dev

down:
	-pkill -f "rag.main" || true
	-pkill -f "app.rag.queues.worker" || true
	-pkill -f "vite" || true
	@echo "SentinelRag servers stopped."
