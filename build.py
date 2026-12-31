"""Joins src/page.html, fonts.css and every numbered module in src/ into one index.html."""
import glob, os

here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, 'src')
read = lambda *p: open(os.path.join(*p), encoding='utf-8').read()

page = read(src, 'page.html').replace('@@FONTS@@', read(here, 'fonts.css'))
modules = sorted(glob.glob(os.path.join(src, '[0-9]*.js')))
scripts = '\n'.join(
    '<script type="module" data-module="%s">\n%s</script>' % (os.path.basename(m).split('-', 1)[1][:-3], read(m))
    for m in modules)

out = os.path.join(here, 'index.html')
open(out, 'w', encoding='utf-8').write(page.replace('<!--MODULES-->', scripts))
print('index.html', os.path.getsize(out), 'bytes from', len(modules), 'modules')
