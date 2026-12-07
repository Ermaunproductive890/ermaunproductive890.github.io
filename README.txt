NEW WEBSITE: Rijo M. John (built Dec 2026 from RMJohn.CV.Nov2026.docx)

FILES
  index.html   Page layout and the fixed text (About, Research areas, Career,
               Teaching, Awards, Gallery, Contact)
  data.js      All the lists: journal articles, reports, op-eds, talks,
               and TV/radio interviews (media)
  styles.css   Colours, fonts and layout
  app.js       Search, tabs, "show all talks", mobile menu, photo zoom
  img/         Web-sized copies of your photos (originals are untouched)

TO ADD A NEW PAPER / OP-ED / TALK / INTERVIEW
  Open data.js in any text editor, copy one line in the right list,
  paste it at the top and change the text. Counts on the page update themselves.
  For a YouTube interview, put the video id (the part after watch?v=) in yt.
  Add  featured: true  to an article to show it as a highlight card (keep it to 4).

TO ADD A GALLERY PHOTO
  Keep the original in Website/Photos/Gallery, named with the event, place
  and year (e.g. "World Bank Health Tax workshop - Delhi - 2023.JPG").
  A 1000 px wide JPEG copy goes in img/gallery, and one line in the
  gallery list at the end of data.js gives its file name and caption.

TO VIEW LOCALLY
  Double-click index.html. Fonts need an internet connection.

TO PUBLISH
  This is a standard static site. It can be hosted free on GitHub Pages,
  Netlify or Cloudflare Pages, and the rmjohn.in domain (GoDaddy) pointed there.
  Google Sites cannot host these files directly.
