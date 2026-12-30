(() => {
const url = v => !v ? '' : v.startsWith('http') ? v
  : v.startsWith('d:') ? 'https://drive.google.com/drive/folders/' + v.slice(2)
  : 'https://drive.google.com/file/d/' + v + '/view';
const g = (name, rows) => ({name, items: rows.map(([n, w, m]) => ({name:n, win:url(w), mac:url(m)}))});
window.SITE = {title:'HNI HUB DRIVERS', sub:'HNI WORKERS', video:'https://www.youtube.com/@kiotvietso8218', groups:[
g('Công cụ hỗ trợ điều khiển', [['MacViewer','','15efL25A0Vmj0sN1C5_ojFJ5zr9YSav5Y']]),
g('Máy in hóa đơn', [
['BPT3','1_HvphlAfXBwiTVo304TQ1hJVGBuf4uxH','1C3Rm15fQXTqv7k2iHFRzLX6Wcp5CsRm3'],
['ZY307','1rsBSApvyP8XoLo_qNrdFHU7gM5PQPT9f','1hxyh9SbN10CEpHl-pXYb-fRnEEM_m0-g'],
['KV804','1SlB6xQG_09ifyu4jNhWqtAKEbRlwIe3W','1hxyh9SbN10CEpHl-pXYb-fRnEEM_m0-g'],
['KV804 ver2.0','1VkSaDfQAukGCJV_LC3Lz9BW9x0GTUCUc'],
['POS Win11','1dy9iuR_IIG0v3U7pp2dkgPNclp80kh94','1C3Rm15fQXTqv7k2iHFRzLX6Wcp5CsRm3'],
['ITP','1Aq3OhjMegSLlyuBzA-IYs9AZpDB4v2aD'],
['iTP86','1WPfG0kSrNyuzacGGfiEr2MywH19zxakr'],
['HPRT POS','1N0ZrfGBxjm-NjGJ5p7tUxpgdwJ9a4ksp'],
['IPOS','1r4hwsTrStjyKLiXiCCQrdCKx5OkNDDXA'],
['Xprinter','1RxeH69NenlZqP9k3vRVh0h7pxxijalQs','1zYUNpHaMUqz3OnIHmVrkl3CdSDsZnOb6'],
['Xprinter 2.0','16pNhkHEzZjgNDN6z5gacDb-D5HsX2MIz'],
['PRP085','1XmXt5gRg57seI6JXEVDFkQi_7IcgB4ax'],
['RP 58-80','1Fg1VMO3hEhamqy1NC1o3fe1ycKspR8pg'],
['POS80series','1nZFLGNCrIywMlZ33T5hlAyvTSvpPK0C7','1WNAI8IhFZ7y2C4w1872PP3yC32BXMD6A'],
['SGT88IV','1neMlS4sfJJE2RO9BvlTc8aqiFGunOdxI','1zYUNpHaMUqz3OnIHmVrkl3CdSDsZnOb6'],
['Tool IP','1fHDVrqy8IcD5PBEZUEL1B6co8syepKco'],
['Tool XP','1ylG9KrjGV95IGCYyYyr_zI_qF94iQpxk'],
['Tool V5.0','1H8GKBqwzM31iH0jrm94sGWU5BoTA42Mn'],
['Tool V3.9','1U-gBCH20vgFpWD6ghYMlzCjqOBl5sjDw'],
['NETtool','1ddxn1kTwI9PmMaqfqV87wE38shy4QZka'],
['Update Firmware KPOS','d:1GtZN2eQ6DIX8oST0jjqJD21J9j1loTQs'],
['Update KV804','1u3wLiGHtY8egYNxF_zL-jKu8Tq9vT64Z']]),
g('Máy in tem', [
['365B','1maU8AB4jFZUBamJJgUdI96GUdIzV7MsP','1V96yTc7walrqkwkc1KtJRKqo0YP_aV_8'],
['365B 4barcode','1fi2xCbIhbhUjjoKevPT0LLWpQjJJtRbN'],
['Tool feed 365B','1PaOxpRIcDQSnH0-aACQ-wFv671Rqg12_'],
['Xprinter_x86','1qNPrY8UpOH4UvqS4HhKxqCKtcNbEh-5C'],
['410B','16KgL4BHUaXE-O_GCVHTWOg0fD5BNxFaW','1mw7ITrjlgHxf7dz_3dM6HDcXhxlTjYu6'],
['Tool 410B','14wq5DzdQZnyxqYRM1Ll_KUINSt8-uked'],
['ZY609','1VXzDz4kLhwEoPbY6faLtdYCOiASeyKMc','1V96yTc7walrqkwkc1KtJRKqo0YP_aV_8'],
['iPOS label','1TZJtZO_zDEKeXBfCe-SF3-L3lldfqMQ1'],
['TSC','1Ph7EvquHTP9ByGFkTvAm1SYoWrBTcU_9'],
['Godex','1JSmV3aDK90HIJ7PMnDrwhvrYLjudpdT7'],
['Zebra','1MQEIJTbKzpq-bj4oyD9c88q9bPprL0NY'],
['Shoptida','1lqHsv46dhmAlsGvw7ALCRR7RQUGRDLJc'],
['HPRT Hóa đơn','1q-EcEsU_dkjkVNOGhSL-erNz2XjE3-4A'],
['HPRT In tem','1g5rwZGP-n-Ix7LSiKXMXvpdnFjKbya-o','1VpF-3EgyjezGwhds6RQJjUnyF0zaax2B'],
['HPRT Tool','1aTZYowm_9iDwoiWF2wetLwu7sOKrKijy']]),
g('Cân điện tử', [
['UPA Q','1fPEnUr9wAhXaBiXudDOMiFgIa0IeIAYF'],
['UWA N','1CV4rqIHT6pPctw2_4Zah11Z9mBfxoajc'],
['UWA M','1S44gBY147QFWfJKZJBtPBSq6sQ8dvhdv'],
['GC27','1erBT9e45gRlGhMFNBDp7jW3qhU-cqq6a'],
['CASH ED-H','1WOkdVCczAFCuKVjC8G18Ik9ufWTLFXev'],
['JWL','1IorvQF4-HD6zsSmjgP95MYXk43lqsU2v'],
['Terminal','1FV4ki88HdMRrw2674SmvWydqRXTDk6wO'],
['Fix Scale','d:12mPFNb5_WEVbuNctgbbZZgG37cZ-90hB'],
['Serial Monitor (Chrome)','1hdGp_fS9s4J2ZM5RW8KZfI_6YEYVYBLW'],
['Serial Monitor Ver 2.0 (Chrome)','1ahPYVprnLvJoGKW1sRUbuCvSaKpMyAPs']]),
g('Cây hiển thị giá', [
['PoleApp 1.0.0','18lL8yOMQdrWtAlgBhFwHkx3DgGzF_-7P'],
['PoleApp 1.1.0','1cCd0UgFm95am1E6hsfumchAywiRfvhYj'],
['PoleApp 1.1.1','1KTCmLgh_CK32UL3Amssho5zYPmeQVyw1'],
['PoleApp ver2.0','1HYSuO10viqNPzYV4liGCfRo-Oj-dGkBT']]),
g('Màn QR', [['KV68 Win 7','1_dRckxU2gBuy5VHRXxccHau_MIOXuCtW'],['F92 Win 7','1SZ_U5FW-GOaSRM9NfMizbDESHXpSJsFX']]),
g('Bartender', [['Bartender','https://www.mediafire.com/file/j9lxl29v2apu3jb/BartenderEnterpriseAutomation-bartenderkiotviet.rar']]),
g('Máy chấm công', [
['DoorKq ver1.0','18DqJI-VZCoAZO4uCwqlmXK9Ul1YO0tuZ'],
['DoorKq ver2.0','1dl_0r_PzgkoGi7IVfA9bBV-SY7-3C2MZ'],
['DoorKq ver3.0','1nry6qFEsHIeVJWeCmGMg5iLjB23HAWel']])
]};
})();
