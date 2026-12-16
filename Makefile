.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara899 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara899 demo

grafico:
	./bin/ara899 grafico assets/grafico.svg

serve:
	./bin/ara899 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara899 grafico /tmp/ara899-grafico-check.svg
	diff assets/grafico.svg /tmp/ara899-grafico-check.svg
	./bin/ara899 demo > /dev/null
	./bin/ara899 buscar curadoria > /dev/null

clean:
	rm -rf node_modules dist
