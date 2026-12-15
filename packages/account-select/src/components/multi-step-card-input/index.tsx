import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useMaskito } from '@maskito/react';
import cn from 'classnames';

import { CARD_MASK, CVV_MASK, EXPIRY_MASK } from '../../constants';
import { useAccountSelect } from '../../context';
import { type CardAddingProps } from '../../types';
import { formatCardNumber, getMaskedCardNumber } from '../../utils/formaters';
import { expirySlashBackspacePreprocessor } from '../../utils/processors';
import { validateCardNumber, validateCVC, validateExpiry } from '../../utils/validate';

import { useValidationError } from './hooks/useValidationError';
import { getCardData } from './utils/getCardData';

import styles from './index.module.css';

type MultiStepCardInputProps = Pick<
    CardAddingProps,
    | 'onSubmit'
    | 'onInput'
    | 'needCVC'
    | 'needExpiryDate'
    | 'expiryAsDate'
    | 'placeholder'
    | 'dataTestId'
> & { open?: boolean | undefined; disabled?: boolean; toggleMenu: () => void };

const getInputSize = (value: string, placeholder: string) =>
    Math.max(value.length, placeholder.length, 1);

export const MultiStepCardInput: React.FC<MultiStepCardInputProps> = memo(
    ({
        onSubmit,
        onInput,
        needCVC = true,
        needExpiryDate = true,
        expiryAsDate = true,
        placeholder,
        dataTestId,
        open,
        disabled,
        toggleMenu,
    }) => {
        const {
            step,
            cardNumber,
            setCardNumber,
            setStep,
            cardExpiry,
            cardCvc,
            setCardCvc,
            setCardExpiry,
        } = useAccountSelect();

        const [touchedFields, setTouchedFields] = useState({
            cardNumber: false,
            expiry: false,
            cvc: false,
        });
        const [activeField, setActiveField] = useState<'cardNumber' | 'expiry' | 'cvv' | ''>('');
        const lastActiveFieldRef = useRef<typeof activeField>('');
        const onlyCard = !needCVC && !needExpiryDate;
        const valuesEmpty = !cardNumber && !cardExpiry && !cardCvc;
        const isCardNumberValid = validateCardNumber(cardNumber);

        const numberRef = useRef<HTMLInputElement | null>(null);
        const expiryRef = useRef<HTMLInputElement | null>(null);
        const cvvRef = useRef<HTMLInputElement | null>(null);

        const numberMaskRef = useMaskito({ options: { mask: CARD_MASK } });
        const expiryMaskRef = useMaskito({
            options: {
                mask: EXPIRY_MASK,
                preprocessors: [expirySlashBackspacePreprocessor],
            },
        });
        const cvvMaskRef = useMaskito({ options: { mask: CVV_MASK } });

        const numberRefCallback = useCallback(
            (element: HTMLInputElement | null) => {
                numberRef.current = element;
                numberMaskRef(element);
            },
            [numberMaskRef],
        );

        const expiryRefCallback = useCallback(
            (element: HTMLInputElement | null) => {
                expiryRef.current = element;
                expiryMaskRef(element);
            },
            [expiryMaskRef],
        );

        const cvvRefCallback = useCallback(
            (element: HTMLInputElement | null) => {
                cvvRef.current = element;
                cvvMaskRef(element);
            },
            [cvvMaskRef],
        );

        useEffect(() => {
            onInput?.(
                getCardData({
                    cardNumber,
                    cardExpiry,
                    cardCvc,
                    needExpiryDate,
                    needCVC,
                    expiryAsDate,
                }),
            );

            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [cardNumber, cardExpiry, cardCvc, needExpiryDate, needCVC, expiryAsDate]);

        useEffect(() => {
            if (step === 1) numberRef.current?.focus();
            if (step === 2) expiryRef.current?.focus();
            if (step === 3) cvvRef.current?.focus();
        }, [step]);

        useEffect(() => {
            if (!open || !lastActiveFieldRef.current) return;

            // Wait for BaseSelect to finish handling the event and moving focus.
            setTimeout(() => {
                const fieldToFocus = lastActiveFieldRef.current;

                if (fieldToFocus === 'cardNumber') numberRef.current?.focus();
                if (fieldToFocus === 'expiry') expiryRef.current?.focus();
                if (fieldToFocus === 'cvv') cvvRef.current?.focus();
            }, 0);
        }, [open]);

        useValidationError({
            cardNumber,
            cardExpiry,
            cardCvc,
            activeField,
            touchedFields,
            needExpiryDate,
            needCVC,
            valuesEmpty,
        });

        const submitIfComplete = useCallback(
            (
                cardNumberValue = cardNumber,
                cardExpiryValue = cardExpiry,
                cardCvcValue = cardCvc,
            ) => {
                const isCardValid = validateCardNumber(cardNumberValue);
                const isExpiryValid = !needExpiryDate || validateExpiry(cardExpiryValue);
                const isCvcValid = !needCVC || validateCVC(cardCvcValue);

                if (!isCardValid) {
                    setStep(1);

                    return;
                }

                if (needExpiryDate && !isExpiryValid) {
                    setStep(2);

                    return;
                }

                if (needCVC && !isCvcValid) {
                    setStep(3);

                    return;
                }

                onSubmit?.(
                    getCardData({
                        cardNumber: cardNumberValue,
                        cardExpiry: cardExpiryValue,
                        cardCvc: cardCvcValue,
                        needExpiryDate,
                        needCVC,
                        expiryAsDate,
                    }),
                );
            },
            [
                cardNumber,
                cardExpiry,
                cardCvc,
                needExpiryDate,
                needCVC,
                expiryAsDate,
                onSubmit,
                setStep,
            ],
        );

        const handleCardNumberFocus = () => {
            lastActiveFieldRef.current = 'cardNumber';
            setActiveField('cardNumber');
            setStep(1);
            // Wait for the unmasked number to render before placing the caret.
            setTimeout(() => {
                const { current } = numberRef;

                if (current) {
                    current.setSelectionRange(current.value.length, current.value.length);
                }
            }, 0);
        };

        const handleExpiryFocus = () => {
            lastActiveFieldRef.current = 'expiry';
            setActiveField('expiry');
            setTouchedFields((prev) => ({ ...prev, expiry: false }));
        };

        const handleCVVFocus = () => {
            lastActiveFieldRef.current = 'cvv';
            setActiveField('cvv');
            setTouchedFields((prev) => ({ ...prev, cvc: false }));
        };

        const handleWrapperBlur = (e: React.FocusEvent<HTMLDivElement>) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setActiveField('');
                setTouchedFields({ cardNumber: true, expiry: true, cvc: true });
            }
        };

        const isNumberMasked = activeField !== 'cardNumber' && isCardNumberValid && !onlyCard;

        const handleCardNumberKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
            if (event.key === 'Tab' && !event.shiftKey && isCardNumberValid && !onlyCard) {
                event.preventDefault();
                setStep(needExpiryDate ? 2 : 3);
            }
        };

        const handleCardNumberChange = ({
            target: { value },
        }: React.ChangeEvent<HTMLInputElement>) => {
            if (value.includes('·')) return;

            const cleanValue = value.replace(/\D/g, '');

            if (
                cleanValue === cardNumber ||
                (isNumberMasked && cleanValue === cardNumber.slice(-4))
            ) {
                return;
            }

            setCardNumber(cleanValue);

            if (open && cleanValue) {
                toggleMenu();
            }

            submitIfComplete(cleanValue, cardExpiry, cardCvc);
        };

        const handleExpiryChange = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
            setCardExpiry(value);
            submitIfComplete(cardNumber, value, cardCvc);
        };

        const handleCvcChange = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
            setCardCvc(value);

            submitIfComplete(cardNumber, cardExpiry, value);
        };

        const handleCardNumberBlur = () => {
            setActiveField('');
            setTouchedFields((prev) => ({ ...prev, cardNumber: true }));
        };

        const handleExpiryBlur = () => {
            setActiveField('');
        };

        const handleCvcBlur = () => {
            setActiveField('');
        };

        const handleClick: React.MouseEventHandler<HTMLInputElement> = (e) => {
            // Restore input focus after the click bubbles to the select field.
            setTimeout(() => {
                if (e.target === numberRef.current) {
                    numberRef.current.focus();
                }
                if (e.target === expiryRef.current) {
                    expiryRef.current.focus();
                }
                if (e.target === cvvRef.current) {
                    cvvRef.current.focus();
                }
            }, 0);
        };

        const areAdditionalFieldsHidden =
            (activeField === 'cardNumber' && step === 1) || !isCardNumberValid;
        const isCardNumberLastVisible = !needExpiryDate || areAdditionalFieldsHidden;
        const isExpiryLastVisible = needExpiryDate && (!needCVC || areAdditionalFieldsHidden);
        const isCvvLastVisible = needCVC && !areAdditionalFieldsHidden;

        const cardNumberPlaceholder = placeholder ?? 'Карта';
        const displayCardNumber = isNumberMasked
            ? getMaskedCardNumber(cardNumber)
            : formatCardNumber(cardNumber);
        const displayCardCvc = cardCvc || '';

        return (
            <div
                className={styles.multistepCardInputWrapper}
                data-test-id={dataTestId}
                onBlur={handleWrapperBlur}
            >
                <div className={styles.inputs}>
                    <input
                        ref={numberRefCallback}
                        onClick={handleClick}
                        disabled={disabled}
                        aria-label='Номер карты'
                        onBlur={handleCardNumberBlur}
                        type='text'
                        placeholder={cardNumberPlaceholder}
                        value={displayCardNumber}
                        onInput={handleCardNumberChange}
                        onKeyDown={handleCardNumberKeyDown}
                        onFocus={handleCardNumberFocus}
                        className={cn(styles.multistepInput, styles.cardNumberInput, {
                            [styles.cardNumberInputValid]: isCardNumberValid && !onlyCard,
                            [styles.stretchedInput]: isCardNumberLastVisible,
                        })}
                        size={getInputSize(displayCardNumber, cardNumberPlaceholder)}
                        inputMode='numeric'
                    />
                    {needExpiryDate && (
                        <input
                            ref={expiryRefCallback}
                            onClick={handleClick}
                            disabled={disabled}
                            aria-label='Срок действия'
                            type='text'
                            value={cardExpiry}
                            onInput={handleExpiryChange}
                            onFocus={handleExpiryFocus}
                            className={cn(styles.multistepInput, styles.expiryInput, {
                                [styles.stretchedInput]: isExpiryLastVisible,
                            })}
                            hidden={areAdditionalFieldsHidden}
                            tabIndex={isCardNumberValid ? 0 : -1}
                            inputMode='numeric'
                            onBlur={handleExpiryBlur}
                            placeholder='ММ/ГГ'
                            size={getInputSize(cardExpiry, 'ММ/ГГ')}
                        />
                    )}
                    {needCVC && (
                        <input
                            ref={cvvRefCallback}
                            onClick={handleClick}
                            disabled={disabled}
                            aria-label='CVC'
                            type='text'
                            value={displayCardCvc}
                            onInput={handleCvcChange}
                            onFocus={handleCVVFocus}
                            className={cn(styles.multistepInput, styles.cvvInput, {
                                [styles.stretchedInput]: isCvvLastVisible,
                            })}
                            hidden={areAdditionalFieldsHidden}
                            tabIndex={isCardNumberValid ? 0 : -1}
                            inputMode='numeric'
                            onBlur={handleCvcBlur}
                            pattern='[0-9]*'
                            placeholder='CVC'
                            size={getInputSize(displayCardCvc, 'CVC')}
                            maxLength={3}
                        />
                    )}
                </div>
            </div>
        );
    },
);
