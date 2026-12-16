# Turns dist/index.html into a page body for hosting as a single-file preview.
import re
html = open('dist/index.html', encoding='utf-8').read()
scripts = re.findall(r'<script type="module" crossorigin>(.*?)</script>', html, re.S)
styles = re.findall(r'<style rel="stylesheet" crossorigin>(.*?)</style>', html, re.S)
font = re.search(r'<link href="https://fonts\.googleapis[^>]+>', html).group(0)
assert len(scripts) == 1 and len(styles) == 1
out = ('<title>DeveLOVEpers</title>\n<meta name="claude:search" content="Interactive edutech website with a catalog of tech courses. Spin an Ashoka Chakra wheel of courses, filter the catalog, tick off lessons, take quick quizzes and work through practice question sets. Has a student and admin login screen that works on the live website. Indian tricolour design with animated page transitions.">\n'
       '<meta name="claude:viewport-fit-sides" content="cover">\n' + font + '\n<style>' + styles[0] + '</style>\n<div id="root"></div>\n<script>window.DL_PREVIEW=true</script>\n<script>' + scripts[0] + '</script>\n')
open('dist/developers.html', 'w', encoding='utf-8').write(out)
print(len(out))
