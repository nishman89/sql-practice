// Every exercise in every lesson: the model answer, run in the browser, is marked correct.
import { test, expect, id } from './fixtures.mjs';
import { loadSite } from '../unit/helpers.mjs';
const s = await loadSite();

for (const [lessonId, L] of Object.entries(s.LESSONS)){
  if (!(L.ex||[]).length) continue;
  test(`${L.title}: all ${L.ex.length} exercise${L.ex.length===1?'':'s'} marked correct`, async ({ page }) => {
    await page.goto(`#/lesson/${lessonId}`);
    await expect(id(page, 'lesson-title')).toHaveText(L.title);
    for (let k = 1; k <= L.ex.length; k++){
      await id(page, `tab-exercise-${k}`).click();
      await id(page, 'show-answer').click(); await id(page, 'copy-answer').click(); await id(page, 'lesson-run').click();
      await expect(id(page, 'verdict'), `exercise ${k}`).toHaveAttribute('data-correct', 'true');
    }
  });
}
test('a wrong answer is marked wrong, with a reason', async ({ page }) => {
  await page.goto('#/lesson/select'); await id(page, 'tab-exercise-1').click();
  await page.locator('#lessonEditor textarea, [data-testid="lesson-editor-input"]').first().fill('SELECT 1;');
  await id(page, 'lesson-run').click();
  await expect(id(page, 'verdict')).toHaveAttribute('data-correct', 'false');
});
test('"Run this" examples show results', async ({ page }) => {
  await page.goto('#/lesson/select'); await id(page, 'run-example-1').click();
  await expect(page.locator('[data-testid^="lesson-result-table"], [data-testid^="inline-result-1"] table').first()).toBeVisible();
});
test('Introduction to joins uses real student and course tables, with an ERD', async ({ page }) => {
  await page.goto('#/lesson/joinsintro');
  await expect(id(page, 'joins-erd')).toBeVisible();
  await expect(id(page, 'joins-erd').locator('svg')).toBeVisible();
  await expect(id(page, 'lesson-local-db-note')).toBeVisible();
  await expect(id(page, 'lesson-body')).not.toContainText('WITH');
  await id(page, 'run-example-1').click();
  const result = page.locator('[data-testid^="lesson-result-table"], [data-testid^="inline-result-1"] table').first();
  await expect(result).toContainText('Lee'); await expect(result).not.toContainText('Nicole');
  await page.locator('#lessonEditor textarea, [data-testid="lesson-editor-input"]').first().fill('SELECT student_name FROM student;');
  await id(page, 'lesson-run').click();
  await expect(page.locator('[data-testid^="lesson-result-table"]').first()).toContainText('Nicole');
});
test('Introduction to joins is a reading lesson that ends with parts of the Northwind ERD', async ({ page }) => {
  await page.goto('#/lesson/joinsintro');
  await expect(id(page, 'tab-exercise-1')).toHaveCount(0);
  for (const [n, links] of [[1, ['Orders.CustomerID links to Customers.CustomerID']], [2, ['Products.CategoryID links to Categories.CategoryID', 'Products.SupplierID links to Suppliers.SupplierID']], [3, ['Order Details.OrderID links to Orders.OrderID', 'Order Details.ProductID links to Products.ProductID']]]){
    const svg = id(page, `joins-nw-erd-${n}`).locator('svg');
    await expect(svg).toBeVisible();
    for (const l of links) await expect(svg).toHaveAttribute('aria-label', new RegExp(l.replace(/\./g, '\\.')));
  }
  await expect(id(page, 'lesson-status')).toHaveAttribute('data-done', 'false');
  await id(page, 'mark-complete').click();
  await expect(id(page, 'lesson-status')).toHaveAttribute('data-done', 'true');
});
test('learners who solved the old joins exercises keep the lesson ticked', async ({ page }) => {
  await page.goto('#/path');
  await page.evaluate(() => { const k='sqlPracticeLab.v1'; const v = JSON.parse(localStorage.getItem(k) || '{}'); v.exDone = {'joinsintro.0':true,'joinsintro.1':true,'joinsintro.2':true,'joinsintro.3':true,'joinsintro.4':true}; localStorage.setItem(k, JSON.stringify(v)); });
  await page.reload();
  await expect(id(page, 'lesson-status-joinsintro')).toHaveText('Done');
});
test('old saved WITH queries in Introduction to joins are replaced by the new starter', async ({ page }) => {
  await page.goto('#/path');
  await page.evaluate(() => { const k='sqlPracticeLab.v1'; const v = JSON.parse(localStorage.getItem(k) || '{}'); v.drafts = { 'joinsintro:learn': "WITH course(id, name) AS (VALUES (1,'Business'))\nSELECT * FROM course;" }; v.tab = { joinsintro:'learn' }; localStorage.setItem(k, JSON.stringify(v)); });
  await page.reload(); await page.goto('#/lesson/joinsintro');
  const ed = page.locator('#lessonEditor textarea, [data-testid="lesson-editor-input"]').first();
  await expect(ed).not.toHaveValue(/WITH/);
});
test('Table aliases: a correct result without the aliases asked for is not accepted', async ({ page }) => {
  await page.goto('#/lesson/aliases');
  await expect(id(page, 'aliases-erd').locator('svg')).toBeVisible();
  await id(page, 'tab-exercise-1').click();
  const ed = page.locator('#lessonEditor textarea, [data-testid="lesson-editor-input"]').first();
  await ed.fill('SELECT student.student_name, course.course_name FROM student INNER JOIN course ON student.course_id = course.course_id;');
  await id(page, 'lesson-run').click();
  await expect(id(page, 'verdict')).toHaveAttribute('data-correct', 'false');
  await expect(id(page, 'verdict')).toContainText('FROM student AS s');
  await ed.fill('SELECT s.student_name, c.course_name FROM student s JOIN course c ON s.course_id = c.course_id;');
  await id(page, 'lesson-run').click();
  await expect(id(page, 'verdict')).toHaveAttribute('data-correct', 'true');
});
test('Introduction to subqueries uses real product and sale tables, with no WITH', async ({ page }) => {
  await page.goto('#/path');
  await page.evaluate(() => { const k='sqlPracticeLab.v1'; const v = JSON.parse(localStorage.getItem(k) || '{}'); v.drafts = { 'subintro:learn': "WITH product(name, category, price) AS (VALUES ('Tea','Drinks',3))\nSELECT * FROM product;", 'subintro:0': "WITH product(name) AS (VALUES ('Tea'))\nSELECT * FROM product;" }; localStorage.setItem(k, JSON.stringify(v)); });
  await page.reload();
  await page.goto('#/lesson/subintro');
  await expect(id(page, 'subquery-erd').locator('svg')).toBeVisible();
  await expect(id(page, 'lesson-local-db-note')).toContainText('product');
  await expect(id(page, 'lesson-body')).not.toContainText('WITH');
  const ed = page.locator('#lessonEditor textarea, [data-testid="lesson-editor-input"]').first();
  await expect(ed).not.toHaveValue(/WITH/);
  await id(page, 'tab-exercise-1').click();
  await expect(ed).not.toHaveValue(/WITH/);
});
