# VUE

- In 'node_modules' zitten de gedownloade dependencies die aanwezig zijn in de package.json. Deze map wordt nooit gepusht naar github, vanwege de potentieel grote downloadsize.
- In 'public' zit een favicon.ico. Dit is het icoon wat in het tabblad getoond wordt.
- In 'src' zitten de assets, componenten en uiteindelijke vue applicatie.
- in '.gitignore' zijn de bestanden beschreven die niet naar github gepusht mogen worden.
- 'index.html' is de via 'build' gegenereerde html-pagina.
- 'package.json' bevat informatie over het vue-project, waaronder de nodige dependencies.

# HET PROJECT OPSTARTEN

Installeer de dependencies:

```sh
npm install
```

Start de server:


```sh
npm run dev
```

Build zet alles om naar 1 html pagina om in te zetten voor productie.

```sh
npm run build
```
