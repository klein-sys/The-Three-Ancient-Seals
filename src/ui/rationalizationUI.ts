import { RadicalExpression, RationalizationQuestion } from '../math/rationalizationQuestions';

const mathNamespace = 'http://www.w3.org/1998/Math/MathML';

function mathText(value: string) {
  const node = document.createElementNS(mathNamespace, 'mtext');
  node.textContent = value;
  return node;
}

function mathRow(expression: string) {
  const row = document.createElementNS(mathNamespace, 'mrow');
  for (const [i, part] of expression.split(/√\(([^()]*)\)/g).entries()) {
    if (!part) continue;
    if (i % 2 === 0) {
      row.append(mathText(part));
    } else {
      const radical = document.createElementNS(mathNamespace, 'msqrt');
      radical.append(mathText(part));
      row.append(radical);
    }
  }
  return row;
}

function renderEquation(name: string, expression: RadicalExpression) {
  const math = document.createElementNS(mathNamespace, 'math');
  math.append(mathText(name + ' = '));
  if (typeof expression === 'string') {
    math.append(mathRow(expression));
  } else {
    const fraction = document.createElementNS(mathNamespace, 'mfrac');
    fraction.append(mathRow(expression[0]), mathRow(expression[1]));
    math.append(fraction);
  }
  return math;
}

export class RationalizationUI {
  private dialog = document.createElement('dialog');
  private chestName: HTMLElement;
  private prompt: HTMLElement;
  private equation: HTMLElement;
  private feedback: HTMLElement;
  private choices: HTMLElement;
  private closeButton: HTMLButtonElement;
  private onClose: (() => void) | null = null;

  constructor(container: HTMLElement) {
    this.dialog.id = 'rationalizationDialog';
    this.dialog.className = 'modal-card rationalization-dialog';
    this.dialog.setAttribute('aria-labelledby', 'rationalizationTitle');
    this.dialog.innerHTML = `
      <header class="modal-header">
        <div>
          <h2 id="rationalizationTitle">Rationalization of Radicals</h2>
          <div class="modal-subtitle" data-chest-name></div>
        </div>
        <button class="btn-secondary btn-sm" type="button" data-close>Exit</button>
      </header>
      <p data-prompt></p>
      <div class="rationalization-equation" data-equation></div>
      <div class="rationalization-choices" role="group" aria-label="Answer choices"></div>
      <p class="rationalization-feedback" role="status" aria-atomic="true"></p>
    `;
    this.chestName = this.dialog.querySelector('[data-chest-name]')!;
    this.prompt = this.dialog.querySelector('[data-prompt]')!;
    this.equation = this.dialog.querySelector('[data-equation]')!;
    this.feedback = this.dialog.querySelector('[role="status"]')!;
    this.choices = this.dialog.querySelector('.rationalization-choices')!;
    this.closeButton = this.dialog.querySelector('[data-close]')!;
    this.closeButton.addEventListener('click', () => this.close());
    this.dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.close();
    });
    container.append(this.dialog);
  }

  open(title: string, question: RationalizationQuestion, hasAxiom: boolean, reward: string, onSolved: () => void, onClose: () => void) {
    this.onClose = onClose;
    this.chestName.textContent = title;
    this.prompt.textContent = question.simplified
      ? 'Which expression is the simplified rationalized form of the given function?'
      : 'Which expression is the rationalized form of the given function?';
    this.equation.replaceChildren(renderEquation(question.name, question.expression));
    this.feedback.textContent = '';
    this.closeButton.textContent = 'Exit';
    this.choices.replaceChildren();

    question.choices.forEach((expression, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-secondary radical-answer';
      const letter = document.createElement('span');
      letter.textContent = String.fromCharCode(65 + i);
      button.append(letter, renderEquation(question.name, expression));
      button.addEventListener('click', () => {
        if (i !== question.answer) {
          button.dataset.incorrect = 'true';
          const source = hasAxiom ? 'Axiom' : 'Inscription';
          this.feedback.textContent = `Choice ${letter.textContent} is incorrect. ${source} says to try this. ${question.hint}`;
          return;
        }

        button.dataset.correct = 'true';
        this.closeButton.textContent = 'Continue';
        this.closeButton.focus();
        for (const choice of this.choices.querySelectorAll('button')) choice.disabled = true;
        this.feedback.textContent = `Correct! ${reward} collected. ${question.explanation}`;
        onSolved();
      });
      this.choices.append(button);
    });

    this.dialog.showModal();
    this.choices.querySelector('button')?.focus();
  }

  close() {
    if (!this.dialog.open) return;
    this.dialog.close();
    const onClose = this.onClose;
    this.onClose = null;
    onClose?.();
  }
}
