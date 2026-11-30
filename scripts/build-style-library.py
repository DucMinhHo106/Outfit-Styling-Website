"""Build public outfit data from a private, visually approved import manifest.

Usage: python scripts/build-style-library.py <approved-outfits.json>
Source attribution stays in that private manifest, outside the web runtime.
"""
from pathlib import Path
import json, hashlib, shutil, sys

root = Path(__file__).resolve().parent.parent
rows = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
assert len(rows) == 60
assert all(sum(r['audience'] == a for r in rows) == 30 for a in ['men', 'women'])
styles = {'work':'Công sở','school':'Đi học','social':'Đi chơi','street':'Dạo phố','presentation':'Thuyết trình/phỏng vấn'}
types = {'kneeskirt':'Chân váy ngang gối','closedblazer':'Áo blazer cài kín','shirt':'Áo sơ mi','vest':'Áo gile','pants':'Quần dài','knit':'Áo dệt kim','inner':'Áo mặc trong','jacket':'Áo khoác','tee':'Áo thun','coat':'Áo khoác dài','longsleeve':'Áo dài tay','plaidpants':'Quần dài kẻ','blazer':'Áo blazer','polo':'Áo polo','cardigan':'Áo cardigan','patternshirt':'Áo sơ mi họa tiết','jeans':'Quần jeans','floralshirt':'Áo sơ mi hoa','shorts':'Quần short','skirt':'Chân váy dài','bowblouse':'Áo blouse thắt nơ','stripedshirt':'Áo sơ mi sọc','miniskirt':'Chân váy ngắn','overshirt':'Áo sơ mi khoác','checktop':'Áo kẻ không tay'}
colors = {'black':('đen','#303034'),'white':('trắng','#f1f1ee'),'gray':('xám','#96969c'),'blue':('xanh dương','#6484a1'),'navy':('navy','#233345'),'brown':('nâu','#6d4d35'),'beige':('be','#c4ae8b'),'green':('xanh rêu','#566047'),'cream':('kem','#e8dfcd'),'burgundy':('đỏ rượu','#74323f')}
outerwear = {'vest','jacket','coat','blazer','cardigan','overshirt'}
bottoms = {'pants','plaidpants','jeans','shorts','skirt','miniskirt','kneeskirt'}
items, templates, photos = {}, [], []
counts = {'men':0,'women':0}
hashes, combinations = set(), set()
for order, row in enumerate(rows):
    assert row['fullBodyReviewed'] and row['labelsReviewed']
    assert row['reviewStatus'] == 'approved'
    source = Path(row['localFile'])
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    assert digest == row['sha256'] and digest not in hashes
    hashes.add(digest)
    combination = (row['audience'], tuple(sorted(row['itemIds'])))
    assert combination not in combinations
    combinations.add(combination)
    counts[row['audience']] += 1
    id = row['audience'] + '-' + str(counts[row['audience']]).zfill(2)
    image = './assets/photos/' + id + '.jpg'
    shutil.copyfile(source, root / image)
    slots = []
    for item_id in row['itemIds']:
        kind, color = item_id.rsplit('-',1)
        name = types[kind] + ' ' + colors[color][0]
        category = 'pants' if kind in bottoms else 'outerwear' if kind in outerwear and item_id != 'vest-blue' else 'tops'
        if item_id not in items:
            items[item_id] = dict(id=item_id,name=name,category=category,type=kind,color=color,hex=colors[color][1],image=image,img=image,tag=types[kind],desc='Chọn món theo loại và màu bạn đang có; ảnh hiển thị toàn bộ cách phối để dễ hình dung.',items=[name],audiences=[],imagesByAudience={})
        if row['audience'] not in items[item_id]['audiences']:
            items[item_id]['audiences'].append(row['audience'])
        items[item_id]['imagesByAudience'].setdefault(row['audience'], image)
        slot = {'pants':'bottom','tops':'top','outerwear':'outerwear'}[category]
        if any(s['id'] == slot for s in slots): slot += '-layer'
        assert not any(s['id'] == slot for s in slots)
        slots.append(dict(id=slot,acceptedItemIds=[item_id],substituteItemIds=[]))
    if any(s['id']=='outerwear' for s in slots):
        assert any(s['id']=='top' for s in slots)
    notes = ['Đối chiếu từng món trong bộ với tủ đồ của bạn. Ưu tiên trang phục vừa vặn và màu sắc gần với mẫu; không cần đúng thương hiệu.']
    if 'school' in row['styleIds']: notes.append('Đi học: áp dụng vào ngày được mặc tự do và tuân thủ quy định đồng phục của trường.')
    if 'work' in row['styleIds']: notes.append('Công sở: đối chiếu quy định nơi làm việc; áo thun và jeans phù hợp môi trường cho ăn mặc thoải mái.')
    if 'presentation' in row['styleIds']: notes.append('Thuyết trình/phỏng vấn: chọn đồ phẳng, gọn gàng và phù hợp mức trang trọng của buổi gặp.')
    notes.append('Giày và phụ kiện là gợi ý hoàn thiện tổng thể; không nằm trong điều kiện chọn món bắt buộc.')
    templates.append(dict(id=id,title=row['title'],name=row['title'],audience=row['audience'],styleIds=row['styleIds'],occasions=row['styleIds'],image=image,img=image,imageSource='Thư viện ảnh phối đồ StyleMIX',fullBodyReviewed=True,requiredSlots=slots,optionalItems=[],instructions=notes,editorialOrder=order,tag=' · '.join(styles[s] for s in row['styleIds']),color=list(dict.fromkeys(i.rsplit('-',1)[1] for i in row['itemIds'])),desc='Bộ phối dễ áp dụng từ những món đang có. Chọn một món để xem phần đã có, món còn thiếu và cách phối.',items=[items[i]['name'] for i in row['itemIds']]))
    photos.append(dict(id=id,image=image,fullBodyReviewed=True,labelsReviewed=True,sha256=digest))
# Specific editorial substitutions: same garment type, explicitly communicated.
for template in templates:
    for slot in template['requiredSlots']:
        item_id = slot['acceptedItemIds'][0]
        alternate = {'tee-white':'tee-black','shirt-white':'shirt-cream','jeans-blue':'jeans-black'}.get(item_id)
        if alternate in items and template['audience'] in items[alternate]['audiences']:
            slot['substituteItemIds'] = [alternate]
def write(name, value):
    (root/'assets/data'/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
compatibility=json.loads((root/'assets/data/wardrobe-compatibility.json').read_text(encoding='utf-8'))
for item in compatibility:
    if item['id'] not in items:items[item['id']]=item
write('item-catalog.json',list(items.values()))
write('outfit-templates.json',templates)
write('photo-library.json',photos)
for legacy in ['ao.json','quan.json','ao-khoac.json']:
    (root/'assets/data'/legacy).unlink(missing_ok=True)
home = root/'assets/js/home.js'
s = home.read_text(encoding='utf-8')
start=s.index('const OUTFITS =');end=s.index('/* ── Style Modal Data',start)
s=s[:start]+'const OUTFITS = '+json.dumps(templates,ensure_ascii=False,indent=2)+';\n\n'+s[end:]
start=s.index('window.STYLE_DATA =');end=s.index('/* ── Render & Filter',start)
chosen={'streetwear':templates[22],'minimal':templates[35],'vintage':templates[2],'sporty':templates[-2]}
s=s[:start]+'window.STYLE_DATA = '+json.dumps({k:dict(title=t['title'],tag=t['tag'],img=t['img'],desc=t['desc'],items=t['items']) for k,t in chosen.items()},ensure_ascii=False,indent=2)+';\n\n'+s[end:]
home.write_text(s,encoding='utf-8')
print(json.dumps({'outfits':len(templates),'counts':counts,'items':len(items),'uniqueImages':len(hashes)}))

# Slider illustrations and their detail modals must describe the same outfit.
import re
page=root/'index.html';html=page.read_text(encoding='utf-8')
for key,t in chosen.items():
 pattern=r'(<div[^>]+id="style-'+key+r'"[\s\S]*?<img[^>]+src=")[^"]+'
 html,n=re.subn(pattern,lambda m:m.group(1)+t['image'],html,count=1)
 assert n==1,key
page.write_text(html,encoding='utf-8')

labels={'streetwear':('Dạo phố','Phối thoải mái để đi dạo, gặp bạn bè và sinh hoạt hằng ngày.'),'minimal':('Công sở','Gợi ý bộ gọn gàng, dễ điều chỉnh theo quy định nơi làm việc.'),'vintage':('Đi học','Bộ phối dễ áp dụng cho ngày được mặc tự do, ưu tiên quy định của trường.'),'sporty':('Đi chơi','Chọn bộ thoải mái cho cuối tuần và những buổi hẹn cùng bạn bè.')}
for key,(label,description) in labels.items():
 pattern=r'(<div[^>]+id="style-'+key+r'"[\s\S]*?<h3 class="slide__title">)[\s\S]*?(</h3>)'
 html=re.sub(pattern,lambda m:m.group(1)+label+m.group(2),html,count=1)
 pattern=r'(<div[^>]+id="style-'+key+r'"[\s\S]*?<p class="slide__desc">)[\s\S]*?(</p>)'
 html=re.sub(pattern,lambda m:m.group(1)+description+m.group(2),html,count=1)
page.write_text(html,encoding='utf-8')
